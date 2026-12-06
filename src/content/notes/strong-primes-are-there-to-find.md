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
    venue: Mathematical Proceedings of the Cambridge Philosophical Society 76(3), pp. 521–528
    year: 1974
    url: https://doi.org/10.1017/S0305004100049252
  - key: diffie1976
    authors: W. Diffie and M. E. Hellman
    title: New Directions in Cryptography
    venue: IEEE Transactions on Information Theory 22(6), pp. 644–654
    year: 1976
    url: https://doi.org/10.1109/TIT.1976.1055638
  - key: rivest1978
    authors: R. L. Rivest, A. Shamir and L. Adleman
    title: A Method for Obtaining Digital Signatures and Public-Key Cryptosystems
    venue: Communications of the ACM 21(2), pp. 120–126
    year: 1978
    url: https://doi.org/10.1145/359340.359342
  - key: williams1982
    authors: H. C. Williams
    title: A p+1 Method of Factoring
    venue: Mathematics of Computation 39(159), pp. 225–234
    year: 1982
    url: https://doi.org/10.1090/S0025-5718-1982-0658227-7
  - key: gordon1984
    authors: J. Gordon
    title: Strong Primes are Easy to Find
    venue: Advances in Cryptology — EUROCRYPT ’84, Lecture Notes in Computer Science 209, Springer, pp. 216–223
    year: 1985
    url: https://doi.org/10.1007/3-540-39757-4_19
  - key: hoffstein2014
    authors: J. Hoffstein, J. Pipher and J. H. Silverman
    title: An Introduction to Mathematical Cryptography (2nd ed.)
    venue: Undergraduate Texts in Mathematics, Springer
    year: 2014
    url: https://doi.org/10.1007/978-1-4939-1711-2

  - key: simmons1977
    authors: G. J. Simmons and M. J. Norris
    title: Preliminary Comments on the M.I.T. Public-Key Cryptosystem
    venue: Cryptologia 1(4), pp. 406–414
    year: 1977
    url: https://doi.org/10.1080/0161-117791833228
---

## Introduction

We stand today nothing revolutionary in the field of cryptography :cite[diffie1976] .Yet the insights i have gained while stuyding this outdated(!) subject throughout this semester gave me an beautiful introduction to number theory and plenty of questions about how fragile out assumptions of security are. 

This is a  billet-deux for the paper "Strong primes are easy to find":cite[gordon1984] writtehn by John Gordon and published in 1984 eurocrypt proceedings.In this paper, Gordon demostrates his algorithm for generating cryptographically strong primes.As the technology progresses with faster, better computational methods and distinct data transmission protocols , different definitions of a cryptographically strong primes have surfaced; however in this survey we will focus on the aforementioned paper and its underlying number theoretical elements.Other than this paper we have also tipped out toes in  elliptic curves, Lenstra's Elliptic curve factorization algorithm.

While studying this object, I think it is natural to ask what is the object we need to keep secret and what is the choice of the medium for this transmisson. Upon deciding on these baselines we can determine the level of strength we must build theoretically. There exists different approaches to keep dfferent classes of information safe. In this text, we will focus on Rivest-Shamir-Adleman (RSA) Cryptosystem and Diffie- Hellmann key exchange protocol.

## Definitions: 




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

:::proposition[Both parties obtain the same key]{#prop-dh-correct}
In :ref[def-dh], Alice and Bob compute the same value:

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

Since the security of both systems depends on how hard these problems are for the specific numbers used, the primes must be chosen carefully. A problem being hard in general does not make every instance of it hard: if $p - 1$ or $p + 1$ factors entirely into small primes, special-purpose algorithms such as Pollard's $p-1$ method and Williams' $p+1$ method can factor $n$ quickly, and the secret is revealed. We therefore need to build primes whose structure leaves no such shortcut. 
This is the idea behind **strong primes**: primes $p$ for which $p - 1$ and $p + 1$ each have a large prime factor, so that the attacks that exploit smooth structure fail.
## The Key Recovery Attacks + Cycling Attack 

### Pollard's p-1 Factorization Attack 
:::definition[Pollard's $p-1$ method]{#def-pollard}
Let $n$ be composite with an unknown prime factor $p$. Choose a base $a$ with $\gcd(a, n) = 1$ and a smoothness bound $B$, and let $M$ be the product of all prime powers $\le B$. Compute

$$
g = \gcd\!\left(a^M - 1 \bmod n,\ n\right).
$$

If $p - 1$ is $B$-smooth, then $p - 1 \mid M$, so $a^M \equiv 1 \pmod{p}$ and $p \mid g$, which usually reveals $p$ :cite[pollard1974].
:::

### William's p+1 Factorization Attack
:::definition[Williams' $p+1$ method]{#def-williams}
Let $n$ be composite with an unknown prime factor $p$. Choose an integer $A > 2$ and a smoothness bound $B$, and let $M$ be the product of all prime powers $\le B$. Define the Lucas sequence

$$
V_0 = 2, \qquad V_1 = A, \qquad V_k = A\,V_{k-1} - V_{k-2},
$$

and compute $g = \gcd(V_M \bmod n - 2,\ n)$. If $p + 1$ is $B$-smooth and $A^2 - 4$ is a non-residue modulo $p$, then $p \mid g$, which usually reveals $p$ :cite[williams1982].
:::

### Cycling Attacks 
:::definition[Cycling attack]{#def-cycling}
Let $(n, e)$ be an RSA public key and $c = m^e \bmod n$ a ciphertext. The attacker computes the sequence

$$
c,\quad c^{e} \bmod n,\quad c^{e^2} \bmod n,\quad c^{e^3} \bmod n,\ \dots
$$

until the first $k \ge 1$ with $c^{e^k} \equiv c \pmod{n}$. The previous term is then the plaintext:

$$
m = c^{e^{k-1}} \bmod n.
\label{eq:cycling}
$$

The attack uses only public information :cite[simmons1977].
:::


## Gordon's Strong Prime Definition and Construction:
:::definition[Strong prime]{#def-strong}
A prime $p$ is *strong* if there are large primes $r$, $s$, $t$ such that

$$
r \mid p - 1, \qquad s \mid p + 1, \qquad t \mid r - 1.
$$
:::


## Elliptic Curves and Hasse' Theorem 




[^1]: Lorem ipsum dolor sit amet, consectetur adipiscing elit.
