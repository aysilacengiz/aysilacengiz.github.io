// rehype-sidenotes: mirror every GFM footnote as a Tufte-style sidenote.
//
// The normal footnote list stays at the bottom of the page (it is what you get
// on narrow screens and without CSS). Next to each reference we also insert
//   <span class="sidenote" role="note">…</span>
// which CSS floats into the right margin on wide screens, and which the page
// script expands inline on narrow screens when the reference is tapped.
import { visit, SKIP } from 'unist-util-visit';

const clone = (n) => structuredClone(n);

// Sidenotes live inside <p>, so they may only contain phrasing content.
// Paragraphs become block-displayed spans; backlinks are dropped.
function toPhrasing(nodes) {
  const out = [];
  for (const node of nodes) {
    if (node.type !== 'element') {
      out.push(node);
      continue;
    }
    if (node.properties?.dataFootnoteBackref !== undefined) continue;
    const children = toPhrasing(node.children || []);
    if (['p', 'div', 'li', 'ul', 'ol', 'blockquote'].includes(node.tagName)) {
      out.push({
        type: 'element',
        tagName: 'span',
        properties: { className: ['sidenote-p'] },
        children,
      });
    } else {
      out.push({ ...node, children });
    }
  }
  // Trim trailing whitespace text left behind by the removed backlink.
  const last = out[out.length - 1];
  if (last?.type === 'text') last.value = last.value.replace(/\s+$/, '');
  return out;
}

export default function rehypeSidenotes() {
  return (tree) => {
    const footnotes = new Map();
    visit(tree, 'element', (node) => {
      if (node.tagName === 'li' && /^user-content-fn-/.test(node.properties?.id ?? '')) {
        footnotes.set(node.properties.id, node);
      }
    });
    if (footnotes.size === 0) return;

    visit(tree, 'element', (node, index, parent) => {
      if (node.tagName !== 'sup' || !parent || index === undefined) return;
      const link = node.children.find(
        (c) => c.type === 'element' && c.tagName === 'a' && c.properties?.dataFootnoteRef !== undefined,
      );
      if (!link) return;
      const target = String(link.properties.href || '').replace(/^#/, '');
      const li = footnotes.get(target);
      if (!li) return;
      const num = link.children.map((c) => c.value ?? '').join('');

      link.properties.className = ['footnote-ref'];
      link.properties['aria-controls'] = `sn-${num}`;

      const sidenote = {
        type: 'element',
        tagName: 'span',
        properties: { className: ['sidenote'], id: `sn-${num}`, role: 'note' },
        children: [
          {
            type: 'element',
            tagName: 'span',
            properties: { className: ['sidenote-number'] },
            children: [{ type: 'text', value: num }],
          },
          ...toPhrasing(clone(li.children)),
        ],
      };
      parent.children.splice(index + 1, 0, sidenote);
      return [SKIP, index + 2];
    });
  };
}
