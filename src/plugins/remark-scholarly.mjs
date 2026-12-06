// remark-scholarly: the small amount of LaTeX-document behaviour Markdown lacks.
//
//  1. Numbered equations. A display block ($$ ... $$) containing \label{eq:name}
//     gets the next number via \tag{n} and an anchor id. Inline $\eqref{eq:name}$
//     becomes a clickable "(n)" link.
//
//  2. Theorem-like blocks via remark-directive:
//       :::theorem[Optional title]{#thm-name}
//       ...
//       :::
//     Kinds: theorem, lemma, proposition, corollary, definition, conjecture,
//     remark, example, proof. All but proof share one counter. `:ref[thm-name]`
//     renders a link showing the box's title, e.g. "Euler's criterion"
//     (or "Theorem 2" when the box has no title).
//
//  3. Citations: `:cite[key]` (or `:cite[key1,key2]`) resolves against the
//     `references` list in frontmatter and renders "[n]" links to the
//     bibliography the page layout prints.
import { visit, SKIP } from 'unist-util-visit';

const THEOREM_KINDS = {
  theorem: 'Theorem',
  lemma: 'Lemma',
  proposition: 'Proposition',
  corollary: 'Corollary',
  definition: 'Definition',
  conjecture: 'Conjecture',
  remark: 'Remark',
  example: 'Example',
  proof: 'Proof',
};

const LABEL_RE = /\\label\{([^}]+)\}/;
const EQREF_RE = /^\s*\\(?:eq)?ref\{([^}]+)\}\s*$/;

const slug = (s) => s.trim().replace(/[^A-Za-z0-9_-]+/g, '-');
const text = (value) => ({ type: 'text', value });

function nodeText(node) {
  if (!node) return '';
  if (typeof node.value === 'string') return node.value;
  return (node.children || []).map(nodeText).join('');
}

export default function remarkScholarly() {
  return (tree, file) => {
    const frontmatter = file.data?.astro?.frontmatter ?? {};
    const references = Array.isArray(frontmatter.references) ? frontmatter.references : [];
    const refIndex = new Map(references.map((r, i) => [r.key, { n: i + 1, ref: r }]));

    const equations = new Map(); // label -> number
    const theorems = new Map(); // id -> "Theorem 2"
    let eqCounter = 0;
    let thmCounter = 0;

    // ---- Pass 0: headings containing math -------------------------------------
    // Give them a clean id and record a "$tex$" version of their text so the
    // table of contents can typeset it (exposed as remarkPluginFrontmatter).
    const headingText = {};
    visit(tree, 'heading', (node) => {
      if (!node.children.some((c) => c.type === 'inlineMath')) return;
      const withTex = node.children
        .map((c) => (c.type === 'inlineMath' ? `$${c.value}$` : nodeText(c)))
        .join('');
      const id = withTex
        .toLowerCase()
        .replace(/\\([a-z]+)/g, ' $1 ')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
      node.data = { ...node.data, hProperties: { ...(node.data?.hProperties ?? {}), id } };
      headingText[id] = withTex;
    });
    if (file.data?.astro?.frontmatter) file.data.astro.frontmatter.headingText = headingText;

    // ---- Pass 1: number equations and theorem blocks -------------------------
    visit(tree, (node, index, parent) => {
      if (node.type === 'math') {
        const m = node.value.match(LABEL_RE);
        if (!m || !parent) return;
        eqCounter += 1;
        const label = m[1];
        const id = slug(label);
        equations.set(label, eqCounter);
        node.value = node.value.replace(LABEL_RE, '') + `\n\\tag{${eqCounter}}`;
        // remark-math pre-builds the hast children at parse time; keep them in sync.
        visit({ type: 'root', children: node.data?.hChildren ?? [] }, 'text', (t) => {
          t.value = node.value;
        });
        parent.children[index] = {
          type: 'equationWrapper',
          data: { hName: 'div', hProperties: { id, className: ['equation'] } },
          children: [node],
        };
        return SKIP;
      }

      if (node.type === 'containerDirective' && THEOREM_KINDS[node.name]) {
        const kind = node.name;
        const kindLabel = THEOREM_KINDS[kind];
        const numbered = kind !== 'proof';
        if (numbered) thmCounter += 1;

        // The [label] of a directive arrives as the first child paragraph.
        let title = '';
        let titleChildren = [];
        const first = node.children[0];
        if (first?.data?.directiveLabel) {
          title = nodeText(first);
          titleChildren = first.children;
          node.children.shift();
        }

        const attrs = node.attributes || {};
        const id = attrs.id || (numbered ? `${kind}-${thmCounter}` : undefined);
        const name = numbered ? `${kindLabel} ${thmCounter}` : kindLabel;
        // Links to this box show its title; untitled boxes fall back to "Theorem 2".
        if (id) theorems.set(id, title ? structuredClone(titleChildren) : [text(name)]);

        const heading = {
          type: 'theoremHead',
          data: { hName: 'p', hProperties: { className: ['theorem-head'] } },
          children: [
            {
              type: 'strong',
              data: { hProperties: { className: ['theorem-name'] } },
              children: [text(name)],
            },
            ...(title
              ? [
                  {
                    type: 'theoremTitle',
                    data: { hName: 'span', hProperties: { className: ['theorem-title'] } },
                    children: [text(' ('), ...titleChildren, text(')')],
                  },
                ]
              : []),
            text('.'),
          ],
        };

        node.data = {
          hName: 'section',
          hProperties: {
            id,
            className: ['theorem', `theorem--${kind}`],
            'aria-label': title ? `${name}: ${title}` : name,
          },
        };
        node.children = [heading, ...node.children];
        if (kind === 'proof') {
          node.children.push({
            type: 'qed',
            data: { hName: 'span', hProperties: { className: ['qed'], 'aria-hidden': 'true' } },
            children: [text('∎')],
          });
        }
      }
    });

    // ---- Pass 2: resolve references ----------------------------------------
    visit(tree, (node, index, parent) => {
      if (!parent || index === undefined) return;

      if (node.type === 'inlineMath') {
        const m = node.value.match(EQREF_RE);
        if (!m) {
          // Keep trailing punctuation on the same line as the formula
          // ("... in $\mathbb{R}^d$." must not wrap before the period).
          const next = parent.children[index + 1];
          const punct = next?.type === 'text' && next.value.match(/^[.,;:!?)\]’”]+/);
          if (punct) {
            next.value = next.value.slice(punct[0].length);
            parent.children[index] = {
              type: 'mathNoBreak',
              data: { hName: 'span', hProperties: { className: ['nobr'] } },
              children: [node, text(punct[0])],
            };
            return SKIP;
          }
          return;
        }
        const n = equations.get(m[1]);
        parent.children[index] = {
          type: 'link',
          url: `#${slug(m[1])}`,
          data: { hProperties: { className: ['eqref'] } },
          children: [text(n ? `(${n})` : `(??${m[1]})`)],
        };
        return SKIP;
      }

      if (node.type === 'textDirective' && node.name === 'ref') {
        const id = nodeText(node).trim();
        parent.children[index] = {
          type: 'link',
          url: `#${id}`,
          data: { hProperties: { className: ['xref'] } },
          children: theorems.has(id) ? structuredClone(theorems.get(id)) : [text(`??${id}`)],
        };
        return SKIP;
      }

      if (node.type === 'textDirective' && node.name === 'cite') {
        const keys = nodeText(node).split(',').map((k) => k.trim()).filter(Boolean);
        const parts = [];
        keys.forEach((key, i) => {
          const hit = refIndex.get(key);
          if (i > 0) parts.push(text(', '));
          parts.push({
            type: 'link',
            url: `#ref-${slug(key)}`,
            data: {
              hProperties: {
                className: ['citation'],
                title: hit ? `${hit.ref.authors} (${hit.ref.year}). ${hit.ref.title}` : `Unknown reference: ${key}`,
              },
            },
            children: [text(hit ? String(hit.n) : `?${key}`)],
          });
        });
        parent.children[index] = {
          type: 'citeGroup',
          data: { hName: 'span', hProperties: { className: ['cite-group'] } },
          children: [text('['), ...parts, text(']')],
        };
        return SKIP;
      }

      // Anything else that remark-directive parsed but we don't handle is turned
      // back into the literal text it came from (e.g. "ratio 3:1" or "12:30").
      if (node.type === 'textDirective' || node.type === 'leafDirective') {
        const colons = node.type === 'textDirective' ? ':' : '::';
        const label = node.children?.length ? `[${nodeText(node)}]` : '';
        parent.children[index] = text(`${colons}${node.name}${label}`);
        return SKIP;
      }
    });
  };
}
