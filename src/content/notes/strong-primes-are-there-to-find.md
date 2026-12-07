---
title: Strong Primes are there to find
date: 2026-12-05
status: Draft
topics: [Cryptography]
abstract: A survey about the paper "Strong Primes are Easy to Find" by John Gordon and what we have studied through spring-semester project.
references:
  - key: pollard1974
    authors: J. M. Pollard
    title: Theorems on Factorization and Primality Testing
    venue: Mathematical Proceedings of the Cambridge Philosophical Society 76(3)
    year: 1974
    url: https://doi.org/10.1017/S0305004100049252
  - key: diffie1976
    authors: W. Diffie and M. E. Hellman
    title: New Directions in Cryptography
    venue: IEEE Transactions on Information Theory 22(6)
    year: 1976
    url: https://doi.org/10.1109/TIT.1976.1055638
  - key: rivest1978
    authors: R. L. Rivest, A. Shamir and L. Adleman
    title: A Method for Obtaining Digital Signatures and Public-Key Cryptosystems
    venue: Communications of the ACM 21(2)
    year: 1978
    url: https://doi.org/10.1145/359340.359342
  - key: williams1982
    authors: H. C. Williams
    title: A p+1 Method of Factoring
    venue: Mathematics of Computation 39(159)
    year: 1982
    url: https://doi.org/10.1090/S0025-5718-1982-0658227-7
  - key: gordon1984
    authors: J. Gordon
    title: Strong Primes are Easy to Find
    venue: Advances in Cryptology — EUROCRYPT ’84, Lecture Notes in Computer Science 209, Springer
    year: 1985
    url: https://doi.org/10.1007/3-540-39757-4_19
  - key: hoffstein2014
    authors: J. Hoffstein, J. Pipher and J. H. Silverman
    title: An Introduction to Mathematical Cryptography (2nd ed.)
    venue: Undergraduate Texts in Mathematics, Springer
    year: 2014
    url: https://doi.org/10.1007/978-1-4939-1711-2

---

## Introduction

We stand today nothing revolutionary in the field of cryptography :cite[diffie1976]. Yet the insights I have gained while studying this outdated(!) subject throughout this semester gave me a beautiful introduction to number theory and plenty of questions about how fragile our assumptions of security are. 

This is a billet-doux for the paper "Strong primes are easy to find":cite[gordon1984] written by John Gordon and published in 1984 EUROCRYPT proceedings. In this paper, Gordon demonstrates his algorithm for generating cryptographically strong primes. As the technology progresses with faster, better computational methods and distinct data transmission protocols, different definitions of a cryptographically strong prime have surfaced; however in this survey we will focus on the aforementioned paper and its underlying number theoretical elements. Other than this paper we have also dipped our toes in elliptic curves, Lenstra's Elliptic curve factorization algorithm.

While studying this object, I think it is natural to ask what is the object we need to keep secret and what is the choice of the medium for this transmission. Upon deciding on these baselines we can determine the level of strength we must build theoretically. There exist different approaches to keep different classes of information safe. In this text, we will focus on Rivest-Shamir-Adleman (RSA) Cryptosystem and Diffie–Hellman key exchange protocol.

## The bricks: 

:::definition[Euler's totient function]{#def-euler}
For a positive integer $n$, Euler's totient function counts the integers up to $n$ that are coprime to $n$:

$$
\varphi(n) = \#\{\, 1 \le k \le n : \gcd(k, n) = 1 \,\}.
$$

Also for distinct primes $p, q$ we have $\varphi(pq) = (p-1)(q-1)$.
:::

:::definition[Carmichael's function]{#def-carmichael}
For a positive integer $n$, Carmichael's function $\lambda(n)$ is the smallest positive integer $m$ such that

$$
a^m \equiv 1 \pmod{n} \quad \text{for every } a \text{ with } \gcd(a, n) = 1.
$$

For prime powers, $\lambda(p^e) = \varphi(p^e)$ when $p$ is odd or $e \le 2$, and $\lambda(2^e) = 2^{e-2}$ when $e \ge 3$.

If $n = p_1^{e_1} \cdots p_r^{e_r}$, then $\lambda(n) = \operatorname{lcm}\big(\lambda(p_1^{e_1}), \dots, \lambda(p_r^{e_r})\big)$. In particular, for distinct odd primes $p, q$ we have $\lambda(pq) = \operatorname{lcm}(p-1, q-1)$, and $\lambda(n) \mid \varphi(n)$.
:::

:::theorem[Chinese Remainder Theorem]{#thm-crt}
Let $n_1, \dots, n_k$ be positive integers with $\gcd(n_i, n_j) = 1$ for all $i \neq j$, and let $N = n_1 n_2 \cdots n_k$. Then for any integers $a_1, \dots, a_k$ the system

$$
\begin{aligned}
x &\equiv a_1 \pmod{n_1} \\
x &\equiv a_2 \pmod{n_2} \\
&\;\;\vdots \\
x &\equiv a_k \pmod{n_k}
\end{aligned}
$$

has a solution, and it is unique modulo $N$. In particular, for distinct primes $p, q$, a number modulo $pq$ is determined by its values modulo $p$ and modulo $q$.
:::

:::definition[Smooth numbers]{#def-smooth}
Let $B$ be a positive integer. A number $m$ is **$B$-smooth** if every prime factor of $m$ is $\le B$. It is **$B$-powersmooth** if every prime power $q^e$ dividing $m$ is $\le B$.
:::

:::theorem[Fermat's Little Theorem]{#thm-fermat}
If $p$ is prime and $p \nmid a$, then $a^{p-1} \equiv 1 \pmod{p}$.
:::

:::lemma[Reducing modulo $n$]{#lem-mod}
Let $p \mid n$. If $x \equiv y \pmod{n}$, then $x \equiv y \pmod{p}$. Also $\gcd(x, n) = \gcd(x \bmod n,\ n)$.
:::

:::definition[Quadratic residue and Legendre symbol]{#def-qr}
Let $p$ be an odd prime and $D$ an integer with $p \nmid D$. $D$ is a **quadratic residue** modulo $p$ if $x^2 \equiv D \pmod{p}$ has a solution, and a **non-residue** otherwise. For any integer $D$, the **Legendre symbol** records which case holds:

$$
\left(\frac{D}{p}\right) =
\begin{cases}
\phantom{-}0 & \text{if } p \mid D, \\
\phantom{-}1 & \text{if } D \text{ is a quadratic residue modulo } p, \\
-1 & \text{if } D \text{ is a non-residue modulo } p.
\end{cases}
$$
:::

:::theorem[Euler's criterion]{#thm-euler-criterion}
Let $p$ be an odd prime. Then for every integer $D$

$$
D^{\frac{p-1}{2}} \equiv \left(\frac{D}{p}\right) \pmod{p}.
$$
:::

:::definition[The field $\mathbb{F}_{p^2}$ and conjugation]{#def-fp2}
Let $p$ be an odd prime and $D$ an integer with $\left(\frac{D}{p}\right) = -1$. Then $\sqrt{D}$ does not exist in $\mathbb{F}_p$, so $x^2 - D$ has no roots in $\mathbb{F}_p$ and is irreducible over $\mathbb{F}_p$. We add a root ourselves, the same way we get $\mathbb{C}$ from $\mathbb{R}$ by adding $i = \sqrt{-1}$: take a new symbol $\sqrt{D}$ with $\left(\sqrt{D}\right)^2 = D$ and let

$$
\mathbb{F}_{p^2} = \mathbb{F}_p(\sqrt{D}) = \{\, u + v\sqrt{D} : u, v \in \mathbb{F}_p \,\} \;\cong\; \mathbb{F}_p[x]/(x^2 - D).
$$

It has basis $\{1, \sqrt{D}\}$ over $\mathbb{F}_p$, so it has degree $[\mathbb{F}_{p^2} : \mathbb{F}_p] = 2$ and $p^2$ elements. The **conjugate** of $z = u + v\sqrt{D}$ is $\bar{z} = u - v\sqrt{D}$.
:::

:::lemma[$\mathbb{F}_{p^2}$ is a field]{#lem-fp2-field}
Every nonzero $z = u + v\sqrt{D} \in \mathbb{F}_{p^2}$ has an inverse,

$$
\left(u + v\sqrt{D}\right)^{-1} = \frac{u - v\sqrt{D}}{u^2 - Dv^2}.
$$
:::

:::proof[]
We need $u^2 - Dv^2 \neq 0$. If $v = 0$ then $u \neq 0$ and $u^2 - Dv^2 = u^2 \neq 0$. If $v \neq 0$ and $u^2 - Dv^2 = 0$, then $D = (u/v)^2$ would be a square in $\mathbb{F}_p$, which contradicts $\left(\frac{D}{p}\right) = -1$. Then $\left(u + v\sqrt{D}\right)\left(u - v\sqrt{D}\right) = u^2 - Dv^2$ gives the inverse.
:::

:::definition[Norm]{#def-norm}
The **norm** of $z = u + v\sqrt{D} \in \mathbb{F}_{p^2}$ is

$$
N(z) = z\,\bar{z} = u^2 - Dv^2 \in \mathbb{F}_p.
$$
:::

:::definition[Frobenius map]{#def-frobenius}
The **Frobenius map** on $\mathbb{F}_{p^2}$ is $\sigma(z) = z^p$.
:::

:::lemma[Freshman's dream]{#lem-freshman}
Let $p$ be a prime and $R$ a commutative ring in which $p = 0$, for example $\mathbb{F}_p$ or $\mathbb{F}_{p^2}$. Then for all $x, y \in R$

$$
(x + y)^p = x^p + y^p.
$$

So the Frobenius map respects addition, and since $(xy)^p = x^p y^p$ it also respects multiplication.
:::

:::proof[]
By the binomial theorem

$$
(x + y)^p = \sum_{i=0}^{p} \binom{p}{i} x^i y^{p-i}.
$$

For $0 < i < p$ we have $\binom{p}{i} = \frac{p!}{i!\,(p-i)!}$. The prime $p$ divides the numerator $p!$, but not the denominator, since $i!$ and $(p-i)!$ are products of numbers smaller than $p$. So $p \mid \binom{p}{i}$, and these terms are $0$ in $R$. Only $i = 0$ and $i = p$ are left, which gives $x^p + y^p$.
:::

:::lemma[Frobenius equals conjugation]{#lem-frob}
Let $\left(\frac{D}{p}\right) = -1$. For every $z \in \mathbb{F}_{p^2}$ we have $\sigma(z) = \bar{z}$.

In particular, let $D = A^2 - 4$ and let $\alpha = \frac{A + \sqrt{D}}{2}$, $\beta = \frac{A - \sqrt{D}}{2}$ be the roots of $x^2 - Ax + 1$. Then $\sigma(\alpha) = \beta$ and $\sigma(\beta) = \alpha$, so $\sigma$ swaps the two roots.
:::

:::proof[]
Write $z = u + v\sqrt{D}$. By the freshman's dream $(x + y)^p = x^p + y^p$ in $\mathbb{F}_{p^2}$. By Fermat's Little Theorem $u^p = u$ and $v^p = v$ for every $u, v \in \mathbb{F}_p$, so

$$
z^p = u^p + v^p \left(\sqrt{D}\right)^p = u + v\, D^{\frac{p-1}{2}} \sqrt{D}.
$$

By Euler's criterion $D^{\frac{p-1}{2}} \equiv \left(\frac{D}{p}\right) = -1 \pmod{p}$, therefore $z^p = u - v\sqrt{D} = \bar{z}$.

For the roots, $\alpha = \frac{A}{2} + \frac{1}{2}\sqrt{D}$ with $\frac{A}{2}, \frac{1}{2} \in \mathbb{F}_p$, so $\sigma(\alpha) = \frac{A}{2} - \frac{1}{2}\sqrt{D} = \beta$, and in the same way $\sigma(\beta) = \alpha$. This is not a coincidence: $\sigma$ fixes every element of $\mathbb{F}_p$, so if $f$ is a polynomial with coefficients in $\mathbb{F}_p$ then $\sigma(f(z)) = f(\sigma(z))$, and $\sigma$ sends a root of $f$ to a root of $f$. Since $\alpha \notin \mathbb{F}_p$, $\sigma(\alpha) \neq \alpha$, so it must be the other root $\beta$.
:::

:::theorem[Galois group of $\mathbb{F}_{p^2} / \mathbb{F}_p$]{#thm-galois}
$\mathbb{F}_{p^2} / \mathbb{F}_p$ is a Galois extension of degree $2$ with

$$
\operatorname{Gal}\!\left(\mathbb{F}_{p^2} / \mathbb{F}_p\right) = \{\, \mathrm{id},\ \sigma \,\}, \qquad \sigma(z) = z^p = \bar{z}.
$$
:::

:::proof[]
Let $\tau$ be an automorphism of $\mathbb{F}_{p^2}$ that fixes every element of $\mathbb{F}_p$. Then $\tau(u + v\sqrt{D}) = u + v\,\tau(\sqrt{D})$, so $\tau$ is determined by where it sends $\sqrt{D}$. Also $\tau(\sqrt{D})^2 = \tau(D) = D$, so $\tau(\sqrt{D}) = \pm\sqrt{D}$. Hence there are at most two such maps: the identity and the conjugation $z \mapsto \bar{z}$.
The conjugation really is such an automorphism: by :ref[lem-frob] it equals $\sigma(z) = z^p$, which respects addition and multiplication by the freshman's dream and fixes $\mathbb{F}_p$ by Fermat's Little Theorem. The number of automorphisms equals the degree $2$, so the extension is Galois.
:::

:::remark[Frobenius fixes $\mathbb{F}_p$ and swaps the roots]{#rem-frob}
**$\sigma$ fixes $\mathbb{F}_p$.** By Fermat's Little Theorem $u^p = u$ for every $u \in \mathbb{F}_p$, so $\sigma(u) = u$. In fact these are the only elements it fixes: $\sigma(z) = z$ means $z^p - z = 0$, a polynomial of degree $p$ has at most $p$ roots in a field, and the $p$ elements of $\mathbb{F}_p$ are already roots. So

$$
\sigma(z) = z \iff z \in \mathbb{F}_p.
$$

**Therefore $\sigma$ swaps the roots.** Let $f(x) = x^2 - Ax + 1$, whose coefficients are in $\mathbb{F}_p$. Since $\sigma$ respects addition and multiplication by the freshman's dream and fixes the coefficients,

$$
f(\sigma(z)) = \sigma(f(z)) \quad \text{for every } z \in \mathbb{F}_{p^2}.
$$

So if $f(\alpha) = 0$ then $f(\sigma(\alpha)) = \sigma(0) = 0$, that is $\sigma$ sends a root of $f$ to a root of $f$. Since $\alpha \notin \mathbb{F}_p$, $\sigma(\alpha) \neq \alpha$, so $\sigma(\alpha)$ must be the other root $\beta$, and in the same way $\sigma(\beta) = \alpha$.

The order matters: $\sigma$ swaps the roots *because* it fixes $\mathbb{F}_p$, where the coefficients of $f$ live, and does not fix $\alpha$.
:::

:::lemma[Elements of norm one]{#lem-norm-one}
Let $\left(\frac{D}{p}\right) = -1$ and $z \in \mathbb{F}_{p^2}$ with $N(z) = 1$. Then $z^{p+1} = 1$, and so $z^M = 1$ for every multiple $M$ of $p + 1$.
:::

:::proof[]
Since Frobenius equals conjugation,

$$
z^{p+1} = z^p \cdot z = \bar{z}\, z = N(z) = 1.
$$

If $M = k(p+1)$, then $z^M = \left(z^{p+1}\right)^k = 1^k = 1$.
:::


## The introduction of the playfield: RSA and Diffie-Helmann

RSA (Rivest–Shamir–Adleman) is an asymmetric (public-key) cryptography algorithm used to securely transmit data, verify digital signatures, and establish trust over open networks:cite[rivest1978]. Too many keywords, i think of digital signatures as a real signature as the inked-signature you would put on a physical contract , but with your digital identitiy.Many processes decsribed in the identity verification can be turned into and analogy of a man coming to your door and checking your id, but that man is made of bits.
Here is the mathematical definiton of RSA: 

:::definition[RSA key generation]{#def-rsa-keys}
Choose distinct primes $p$ and $q$ and set

$$
n = pq, \qquad \varphi(n) = (p - 1)(q - 1).
\label{eq:rsa-modulus}
$$

Choose an integer $e$ with $1 < e < \varphi(n)$ and $\gcd(e, \varphi(n)) = 1$, and let $d$ be its inverse modulo $\varphi(n)$:

$$
ed \equiv 1 \pmod{\varphi(n)}.
\label{eq:rsa-inverse}
$$

The *public key* is $(n, e)$ and the *private key* is $d$.
:::

:::definition[RSA encryption and decryption]{#def-rsa-enc}
For a message $m \in \{0, 1, \dots, n - 1\}$, the ciphertext and the decryption are

$$
c = m^e \bmod n, \qquad m' = c^d \bmod n.
$$

with $m$ being the plaintext, $c$ being the corresponding ciphertext.
:::

:::theorem[Correctness of RSA]{#thm-rsa-correct}
With keys as in :ref[def-rsa-keys], decryption recovers the message:

$$
(m^e)^d \equiv m \pmod{n} \quad \text{for every } m \in \mathbb{Z}.
$$
:::proof 
#### Case 1: 
Assume $p | m$ then $(p,m) = 1$,

$$
m \equiv 0 \pmod{p} \Rightarrow m^{ed} \equiv \pmod{p}.\text{ Clear.}
$$ 

#### Case 2: 
Assume $ p \nmid {m} $ then by Fermat's Little Theorem $ m^{p-1} \equiv 1 \pmod{p} $.
Since by the definition of our key generation $ed \equiv 1 \pmod{\phi{(n)}}$ we can rewrite $ed$ such that,
$$
m^{ed} \equiv m^{1 + k(q-1)(p-1)} \pmod{p}, k \in \mathbb{Z}
$$
Since $m^{p-1} \equiv 1 \pmod{p};
$$
m^{ed} \equiv m \cdot 1^{k(q-1)} \equiv m \pmod{p}
$$
After having $q$ go through the similar processes, we obtain:
$$ 
m^{ed} \equiv m \pmod{p} \text{and} m^{ed} \equiv m \pmod{q}
$$
Since $n = p \cdot q $ By the Chinese Remainder theorem we get: 
$$ 
m^{ed} \equiv m \pmod{n} 
$$
:::

--------------------------
The Diffie-Hellmnann Key exchange protocol is mainly built for the secure communications of two parties almost always called Alice and Bob, and an eavesdropper Eve. 



:::definition[Diffie–Hellman key exchange]{#def-dh}
Alice and Bob publicly agree on a large prime $p$ and a generator $g$ of the multiplicative group $\mathbb{Z}_p^*$.

1. Alice picks a secret $a \in \{1, \dots, p - 2\}$ and sends $A = g^a \bmod p$.
2. Bob picks a secret $b \in \{1, \dots, p - 2\}$ and sends $B = g^b \bmod p$.
3. Alice computes $s = B^a \bmod p$, and Bob computes $s = A^b \bmod p$.

The value $s$ is their *shared secret*.
:::

:::proposition[Both parties obtain the same key]
 Alice and Bob compute the same value:

$$
B^a \equiv A^b \equiv g^{ab} \pmod{p}.
\label{eq:dh-shared}
$$
:::

:::proof
By the definitions of $A$ and $B$,

$$
\begin{aligned}
B^a &\equiv \left(g^b\right)^a = g^{ab} \pmod{p}, \\
A^b &\equiv \left(g^a\right)^b = g^{ab} \pmod{p}.
\end{aligned}
$$
:::

$$
\begin{array}{lcr}
\textbf{Alice} & \text{public: } p,\ g & \textbf{Bob} \\[6pt]
\text{secret } a & & \text{secret } b \\[4pt]
A = g^a \bmod p & \xrightarrow{\quad A \quad} & \\[4pt]
& \xleftarrow{\quad B \quad} & B = g^b \bmod p \\[6pt]
s = B^a \bmod p & & s = A^b \bmod p
\end{array}
$$

The shared secret $s$ is not used directly. Both parties derive a symmetric key $K = \mathrm{KDF}(s)$ with a key derivation function, then encrypt their messages with a fast symmetric cipher such as AES under $K$. Diffie–Hellman only establishes the key; the data itself is protected by symmetric encryption.


## How these two algorithms provide the security? 
The assumptions of security in public key cryptography are built on two computationally hard problems. A problem is called *computationally hard* if no known algorithm can solve it in time polynomial in the size of the input. Checking a proposed solution may be easy, but finding one with the best known methods takes time that grows faster than any polynomial, so for large enough parameters it is infeasible in practice. 
The two problems in question are the **integer factorization problem** and the **discrete logarithm problem**. RSA rests on the first: the public modulus $n = pq$ is the product of two large primes, and anyone who could factor $n$ could compute $\varphi(n) = (p-1)(q-1)$ and from it the private exponent $d$, where $ed \equiv 1 \pmod{\varphi(n)}$. Diffie–Hellman rests on the second: the two parties publish $g^a \bmod p$ and $g^b \bmod p$ and share the secret $g^{ab} \bmod p$, and an eavesdropper who could solve for $a$ from $g^a \bmod p$ could recover that shared secret.

:::definition[Integer factorization problem]{#def-ifp}
Given a composite integer $n$, find a non-trivial factor of $n$, that is an integer $d$ with $1 < d < n$ and $d \mid n$. In the case used by RSA, $n = pq$ is the product of two large distinct primes, and the problem is to find $p$ and $q$.
:::

:::definition[Discrete logarithm problem]{#def-dlp}
Let $p$ be a prime and $g$ a generator of $(\mathbb{Z}/p\mathbb{Z})^{*}$. Given $h \in (\mathbb{Z}/p\mathbb{Z})^{*}$, find an integer $x$ with

$$
g^{x} \equiv h \pmod{p}.
$$

Such an $x$ is unique modulo $p - 1$, and it is called the **discrete logarithm** of $h$ to the base $g$, written $x = \log_g h$.
:::

Since the security of both systems depends on how hard these problems are for the specific numbers used, the primes must be chosen carefully. A problem being hard in general does not make every instance of it hard: if $p - 1$ or $p + 1$ factors entirely into small primes, special-purpose algorithms such as Pollard's $p-1$ method and Williams' $p+1$ method can factor $n$ quickly, and the secret is revealed. We therefore need to build primes whose structure leaves no such shortcut. 
This is the idea behind **strong primes**: primes $p$ for which $p - 1$ and $p + 1$ each have a large prime factor, so that the attacks that exploit smooth structure fail.
## Gordon's Strong Prime Definiton
:::definition[Strong prime]{#def-strong}
A prime $p$ is *strong* if there are large primes $r$, $s$, $t$ such that

$$
r \mid p - 1, \qquad s \mid p + 1, \qquad t \mid r - 1.
$$
:::

At first sight these extra conditions look expensive: we are not looking for any large prime anymore, but for one with three more large primes hidden in its structure. The main result of the paper, and the reason for its title, is that this worry is unfounded. Gordon shows that the problem of finding strong, random, large primes is only about $19\%$ harder than finding random, large primes :cite[gordon1984]. So the protection against the attacks of the previous section (:ref[def-pollard], :ref[def-williams], :ref[def-cycling]) comes almost for free, and there is little reason not to use strong primes.




## The Key Recovery Attacks + Cycling Attack 

### Pollard's p-1 Factorization Attack 
:::definition[Pollard's $p-1$ method]{#def-pollard}
Let $n$ be composite with an unknown prime factor $p$ such that $p-1$ is $B$-powersmooth (every prime power dividing $p-1$ is $\le B$). Choose a base $a$ with $\gcd(a, n) = 1$ and a bound $B$, and let $M = B!$. Compute

$$
g = \gcd\!\left(a^M - 1 \bmod n,\ n\right).
$$

- if $1<g<n$ output is $g$.
- if $g =1$ increase B
- if $g=n$ check the intermediate steps, change a or decrease B.
 :cite[pollard1974].
:::


:::proof[]
There are things we need to notice before starting. We can rewrite $p-1$ as a product of prime-powers: 
$$
p-1 = q_1^{e_1}q_2^{e_2}q_3^{e_3}\cdots q_r^{e_r} 
$$ 
Since $p-1$ is $B$-powersmooth we can say $q_i^{e_i} \leq B $. For every $i \neq j$ pair $(q_i,q_j) = 1$ since they are distinct primes, so the $q_i^{e_i}$ are different numbers from $\{1, 2, \dots, B\}$ and each of them is a separate factor in $B! = 1 \cdot 2 \cdots B$. 

Therefore their product $p-1 | M$. We can write $M$ as $k(p-1)$ for some integer $k$.
Now it is time to use the other given fact. 
It is stated $\gcd(a, n) = 1$ and $p|n$, so we have $p \nmid a$. By Fermat's Little Theorem we get ;
$$
a^{p-1} \equiv 1 \pmod{p}
$$
Then we have;
$$
a^{M} \equiv a^{k(p-1)} \equiv 1^k \equiv 1 \pmod{p}
$$
Then $p| a^{M}-1$ and $p|n$, if we call $g = \gcd(a^M-1,n)$, then $p|g$, so $g > 1$.

We compute $a^M$ mod $n$ because we do not know $p$, and since $p|n$ reducing mod $n$ does not change anything mod $p$.
Also $\gcd(a^M-1,n) = \gcd(a^M-1 \bmod n,\ n)$, so this is the same $g$ as in the definition.
If $g<n$ we found a factor of $n$. If $g=n$, then $a^M \equiv 1 \pmod{q}$ for every prime $q|n$, that is why we change $a$ or decrease $B$.
:::

$p-1$ having a large prime factor $r$ protects ........

### William's p+1 Factorization Attack
:::definition[Williams' $p+1$ method]{#def-williams}
Let $n$ be composite with an unknown prime factor $p$ such that $p+1$ is $B$-powersmooth (every prime power dividing $p+1$ is $\le B$). Choose an integer $A > 2$ with $\left(\frac{A^2 - 4}{p}\right) = -1$ and a bound $B$, and let $M = B!$. Define the Lucas sequence

$$
V_0 = 2, \qquad V_1 = A, \qquad V_k = A\,V_{k-1} - V_{k-2},
$$

and compute

$$
g = \gcd\!\left(V_M \bmod n - 2,\ n\right).
$$

- if $1<g<n$ output is $g$.
- if $g =1$ increase B
- if $g=n$ check the intermediate steps, change A or decrease B.
 :cite[williams1982].
:::

:::proof[]
There are things we need to notice before starting. First, where does $D$ come from? The sequence $V_k$ is a linear recurrence, and the usual trick is to try $V_k = x^k$:

$$
x^k = A\,x^{k-1} - x^{k-2} \quad\Longrightarrow\quad x^2 - Ax + 1 = 0.
$$

So the recurrence comes with its **characteristic polynomial** $f(x) = x^2 - Ax + 1$. By the quadratic formula its two roots are

$$
\alpha = \frac{A + \sqrt{D}}{2}, \qquad \beta = \frac{A - \sqrt{D}}{2}, \qquad \text{where } D = A^2 - 4
$$

is the discriminant of $f$. Then $\alpha + \beta = A$ and $\alpha\beta = 1$. We claim $V_k = \alpha^k + \beta^k$. It is true for $k = 0, 1$ since $\alpha^0 + \beta^0 = 2$ and $\alpha + \beta = A$. Since $\alpha^2 = A\alpha - 1$, multiplying by $\alpha^{k-2}$ gives $\alpha^k = A\alpha^{k-1} - \alpha^{k-2}$, and the same holds for $\beta$. Adding them we get the same recurrence as $V_k$, so by induction $V_k = \alpha^k + \beta^k$ for every $k$.

Now the question is where $\alpha$ and $\beta$ live modulo $p$. The formula for them has a $\sqrt{D}$ and a division by $2$, so we need to know if these make sense in $\mathbb{F}_p$.

It is given that $\left(\frac{D}{p}\right) = -1$ (see :ref[def-qr]), and this tells us three things:

- $p \nmid D$, since otherwise the symbol would be $0$, not $-1$;
- $p$ is odd, since the Legendre symbol is only defined for odd primes;
- $D$ is a non-residue, that is there is no $x \in \mathbb{F}_p$ with $x^2 = D$, so $D$ has no square root in $\mathbb{F}_p$.

Dividing by $2$ is not a problem. Since $p$ is odd, $\gcd(2, p) = 1$, so $2$ has an inverse modulo $p$, namely $\frac{p+1}{2}$, because $2 \cdot \frac{p+1}{2} = p + 1 \equiv 1 \pmod{p}$.

The square root is the problem. Assume $f$ had a root $c \in \mathbb{F}_p$. Then $c^2 - Ac + 1 = 0$, and multiplying by $4$ and completing the square we get;

$$
4c^2 - 4Ac + 4 = 0 \quad\Longrightarrow\quad (2c - A)^2 = A^2 - 4 = D.
$$

So $2c - A \in \mathbb{F}_p$ would be a square root of $D$, which contradicts $D$ being a non-residue. Therefore $f$ has no roots in $\mathbb{F}_p$, so $\alpha, \beta \notin \mathbb{F}_p$.

Finally, $f$ has degree $2$, so if it could be factored over $\mathbb{F}_p$ the factors would have degree $1$, that is $f(x) = (x - c)(x - c')$ with $c, c' \in \mathbb{F}_p$, and $c$ would be a root. Since there are no roots, $f$ is **irreducible** over $\mathbb{F}_p$, and to find $\alpha$ and $\beta$ we have to go to a bigger field.

**The Galois extension.** Since $\mathbb{F}_p$ has no square root of $D$, we add one and work in $\mathbb{F}_{p^2} = \mathbb{F}_p(\sqrt{D})$ (see :ref[def-fp2]), which is a field (see :ref[lem-fp2-field]). Both $\alpha$ and $\beta$ are in it, so it is the splitting field of $f$ over $\mathbb{F}_p$. Its Galois group is $\{\mathrm{id}, \sigma\}$, where $\sigma(z) = z^p$ is the Frobenius map (see :ref[thm-galois]). Since $\sigma$ fixes $\mathbb{F}_p$ it sends roots of $f$ to roots of $f$, and since $\alpha \notin \mathbb{F}_p$ we get $\sigma(\alpha) = \beta$: $\sigma$ swaps the roots (see :ref[rem-frob]).

The norm (see :ref[def-norm]) is the product of an element with its Galois conjugate, so

$$
N(\alpha) = \alpha\,\sigma(\alpha) = \alpha\beta = 1,
$$

and in the same way $N(\beta) = 1$. Then

$$
\alpha^{p+1} = \alpha^p \cdot \alpha = \sigma(\alpha)\cdot\alpha = N(\alpha) = 1,
$$

and in the same way $\beta^{p+1} = 1$. This is exactly the lemma on elements of norm one (see :ref[lem-norm-one]).

We also need $p + 1 \mid M$, this is the same argument as for Pollard. Write $p + 1 = q_1^{e_1} \cdots q_r^{e_r}$. Since $p+1$ is $B$-powersmooth, the $q_i^{e_i}$ are different numbers from $\{1, 2, \dots, B\}$, so each of them is a separate factor in $B!$. Therefore $p + 1 \mid M$ and we can write $M = k(p+1)$ for some integer $k$.

Then we have;

$$
V_M = \alpha^M + \beta^M = \left(\alpha^{p+1}\right)^k + \left(\beta^{p+1}\right)^k = 1^k + 1^k = 2 \quad \text{in } \mathbb{F}_{p^2}.
$$

$V_M$ is an integer, so this means $V_M \equiv 2 \pmod{p}$, that is $p \mid V_M - 2$.

The recurrence for $V_k$ only uses addition and multiplication, so we can reduce modulo $n$ at every step and get $x = V_M \bmod n$. Since $p \mid n$, by :ref[lem-mod] we have $x \equiv V_M \equiv 2 \pmod{p}$. Then $p \mid x - 2$ and $p \mid n$, so $p \mid \gcd(x - 2, n) = g$.
As for Pollard, if some other prime $q \mid n$ has $V_M \not\equiv 2 \pmod{q}$ then $g < n$ and we found a factor of $n$; otherwise $g = n$ and we change $A$ or $B$.
:::

$p+1$ having a large prime factor ........

### Cycling Attacks 
This attack type does not directy go for the hard problems. It protects RSA encryption directly. 
Assume you are Eve.If scheme's prime is not strong enough you can re-encrypt it until you get your ciphertext again. Since you can see the ciphertext from the start i.e. you only use the public information.

:::definition[Cycling attack]{#def-cycling}
Let $(n, e)$ be an RSA public key and $c = m^e \bmod n$ a ciphertext. The attacker computes the sequence.

$$
c,\quad c^{e} \bmod n,\quad c^{e^2} \bmod n,\quad c^{e^3} \bmod n,\ \dots
$$

until the first $k \ge 1$ with $c^{e^k} \equiv c \pmod{n}$. The previous term is then the plaintext:

$$
m = c^{e^{k-1}} \bmod n.
\label{eq:cycling}
$$
:::
Before showing how it works we need toshow if the cycle really closes. Because we claim it closes so we can actually reach the plaintext.

:::claim[]
- Let $d = ord_n(c)$
If $e^k \equiv 1 \pmod{d}$ then $c^{e^k} \equiv 1 \pmod{n}$
rewriting $e^k = 1 +jd$ gives us $c^{e^k} \equiv c \cdot (c^d)^j \equiv c \cdot 1^j \equiv c \pmod{n} $

Another claim is the plaintext is the step before. if $c^{e^k} \equiv c$, then $m = c^{e^{k-1}}$

  Since $gcd(e,\lambda(n)) = 1$. The map $x \mapsto x^e$ is a bijection of ${\mathbb{Z}/n\mathbb{Z}}^{\times}$, both $m$ and $c^{e^{k-1}}$ map to $c$.


:::

$r-1$ having a large prime factor .......


## Gordon's Strong Prime  Construction:



## How often do we have them?


## Elliptic Curves and Hasse's Theorem 
An elliptic curve is a smooth cubic curve whose points we can "add" together. That turns a simple shape into a playground with its own arithmetic.





[^1]: Lorem ipsum dolor sit amet, consectetur adipiscing elit.
