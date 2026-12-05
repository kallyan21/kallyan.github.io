---
title: A first pass at a variant-calling pipeline
categories: [Bioinformatics]
tags: [bioinformatics, genomics, notes]
---
Sample post showing math and code. Inline math like $p = k/n$ works, and so do display equations:

$$
\mathrm{AF} = \frac{\text{alt reads}}{\text{alt reads} + \text{ref reads}}
$$

```python
def allele_fraction(alt, ref):
    return alt / (alt + ref)
```
