# The Advanced Matrix Factorization Jungle Page

## [View the Live Page](https://igorcarron.github.io/welcome-to-the-matrix-factorization-jungle/)

The [original introduction](archive.html#introduction) and [August 2011 announcement](https://nuit-blanche.blogspot.com/2011/08/current-jungle-in-matrix-factorization.html) explain the name. A name such as sparse PCA can cover several formulations. Compare the unknowns, constraints and losses before picking an algorithm. Phase transitions show where recovery becomes reliable under a specified model. The [Jungle illustration](credits.html#jungle-art) was generated for this edition.

## Timeline

The [interactive timeline](./#timeline) covers every technique. Select a decade to inspect individual years. Filter by family, contributor or milestone and download the selection as CSV. Use [the history of fast products](./#timeline/fast-products) or link to a single record with [the history of FFT](./#timeline/fft). Each entry in `history` has a source and an event type. A dated paper may describe a later variant. Do not assign priority from a date alone.

## LoRA and related adapters

[Browse the LoRA family](./#lora-family) by the part of the model that changes. The [interactive comparison](./#compare=lora,loha,dora) shows why the factor width alone cannot tell you the rank of the final change. Use [the adapter timeline](./#timeline/lora-family) to find the original work. The three heat maps use synthetic data and a local singular value decomposition.

Each adapter record contains a branch, a list of trainable symbols and a parameter count. Some methods factor an update or a direction correction. COMPACTER factors an inserted projection. LoRA+, rsLoRA and DyLoRA appear under [LoRA algorithms](./#implementation/lora). For a machine-readable list, filter `methods.json` on `adapter` and sort by `adapter.order`.

## Technique explorer

The [default view](./#catalog) starts with all 24 techniques in Igor Carron’s [original Jungle](./#original). The 23 with imposed constraints come first, then full SVD. Single-vector compressed sensing leads the extended list. Use `original_order` for the historical sequence. Choose “Imposed constraints first” to prioritize structural restrictions across both groups.

[Explore by structure](./#structures) groups 30 techniques by the work they save or the structure they identify. [Matrix equations](./#matrix-equations) links eight equations to solution algorithms and nearby factorizations. Transport Riccati belongs to both collections. A [Cauchy matrix example](./#cauchy) illustrates compressibility and a [Sylvester example](./#sylvester) exposes a singular case. The agent queries are `By structure` and `Matrix equations`.

The [matrix factorization view](./?scope=matrix#catalog) names the target of each exact or approximate product. Targets include matrix functions, measured entries, blocks, inverses and sketches. [Tensor and Kronecker products](./?scope=tensor#catalog) have their own view. [Related methods](./?scope=related#catalog) include inverse problems, additive decompositions, parameterized models and solver operations. Search covers the [whole catalog](./?scope=all#catalog). The scope controls narrow any topic, including [preconditioners that explicitly factor a matrix](./?goal=Precondition&scope=matrix#catalog).

[Diffusion synthetic acceleration](./?q=dsa#dsa) illustrates the distinction between an additive correction and the [exact block LDU factorization](./#schur-pc) of the coupled system.

[Jun Lu’s first map](./#maps) links related decompositions. [The second](./#maps/conditions) starts with the structure of the matrix. Both reproduce Jun Lu’s figures from [Matrix Decomposition and Applications](https://arxiv.org/abs/2201.00145). The 29 topics across the figures link to matching entries or algorithms. A selector beside either map reaches every topic and [orthogonal Procrustes](./#procrustes), a related alignment problem. Search for [Jun Lu](./?q=Jun+Lu#catalog) or filter the data by `lu_figures`. The stable CPQR link uses `#rrqr`. The stronger exchange condition is under `#strong-rrqr`.

[Fast matrix–vector products](./#fast-products) groups exact transforms, hierarchical approximations and [structured random projections](./#random-projections). Try the same logarithmic interaction matrix with a circulant embedding and with multipole expansions. Change the spacing or expansion order. The random map diagrams show PHD, SRHT, Fastfood and SORF with the same normalized Hadamard convention. Use `fast_product.branch` in the catalog or browser tools.

[Fourier matrix factorization](./#fft) shows how the eight-point Fourier matrix splits into a permutation and three sparse butterfly stages. Follow an input through each stage, or [compare FFT algorithms](./#implementation/fft) for different signal lengths.

[Kernel factorization](./#kernel) seeks a feature matrix Φ for a positive semidefinite kernel K. [Compare algorithms](./#implementation/kernel) for spectral features, Nyström sampling, pivoted Cholesky and random Fourier features. The last approach needs the sample coordinates and a compatible kernel.

Each line of `formula` represents an equation. `known` lists the inputs provided at the start, including budgets and tolerances. `unknown` lists every quantity to compute. This includes intermediate factors, residuals and final results. Use `roles` for their definitions. In the [Fast Multipole Method](./#fmm), the inputs are the kernel and geometry A, source charges q and tolerance ε. Construct the near-field matrix S and the far-field factors U, K and V. Apply them to q to obtain the potential estimate u.

The notation control switches between standard symbols and the original A = DX convention. Try `?notation=dx#compare=svd,nmf,dictionary-learning`. The table and cards show the form, loss or error, known inputs, unknowns and constraints. Open a row for symbol definitions, calculation steps, recovery assumptions and the solver objective. The JSON uses standard fields with optional `dx` overrides. Both WebMCP tools accept `notation` set to `standard` or `dx`. The catalog and JSON put imposed constraints first. NMF, dictionary learning, sparse PCA and pLSI lead the list. An inverse problem can have a sparsity or rank constraint even when its sensing operator is already known. An intrinsic property such as the orthogonality of Q in QR does not change priority. Choose [Common techniques first](./?sort=common#catalog) to restore the familiarity ranking.

## Techniques, algorithms and implementations

Each row describes a technique. Expand it in [Tree view](./?view=tree#catalog) to see how to compute its factors, then follow a software link or open a small code example. For instance, [NMF with coordinate descent](./#implementation/nmf/coordinate-descent) and [NMF with multiplicative updates](./#implementation/nmf/multiplicative-frobenius) can fit the same Frobenius loss. A package can offer both algorithms with different settings.

In `methods.json`, follow `methods[].algorithms[].implementations[]`. Each algorithm has an ID within its technique, a reference and computational details. Each implementation has a name, a detail describing its use, and either a project URL or a Python example. These are selected examples. The top-level software link is a general resource for the technique.

Open the [BLAS and LAPACK guide](./#blas), [compare LU implementations](./#implementation/lu) or [find sparse factors using Level 3 BLAS](./?constraint=Sparsity&blas=3#catalog). An algorithm profile identifies the kernels, relevant LAPACK routines, arithmetic, storage, parallelism, GPU considerations, communication and reference. Estimates are specific to the indicated phase. Actual timings depend on the input, hardware and implementation.

The JSON fields are `imposed_constraints`, `common_order` and `algorithms`. Filter by a tag, a BLAS level, or both. `search_methods` accepts the same criteria as the page. A BLAS match selects the method and keeps all variants available for comparison. An empty `blas_levels` means the main work uses other kernels. An empty `algorithms` array means no computational profile is listed yet.

Open `#compressed-sensing` for a sparse vector example. Use `#compare=compressed-sensing,mmv,mcs` to compare sparse vectors, shared row support and low-rank matrix sensing.

Browse the seven families, search by formula or application, or use **Help me choose** to compare methods for a specific engineering problem. Try `#wiener-hopf` for the half-line example, `#lab` for an interactive truncated SVD and `#phases` for the spiked covariance model. The [long-form edition](archive.html) retains the original topic notes and figures.

## Engineering topics

Use [Matrices of functions](./#matrix-functions) for the interactive Toeplitz shift, Wiener–Hopf, Smith, Smith–McMillan and spectral factors. [Compare LDU, Wiener–Hopf and Smith](./#compare=ldu,wiener-hopf,smith) to see how triangularity, analyticity and divisibility differ.

The [preconditioner explorer](./#preconditioners) filters by method family, system properties, matrix access, GPU execution pattern, setup cost and application cost. Performance labels are qualitative. The [Fast Multipole Methods](./#multipole) section separates five forward methods, the H² representation and two approximate solves. Each entry links to its relatives and original sources.

## For agents and maintainers

- [Source index](credits.html) and [image metadata](credits.json) identify original authors, works, figures and publishers. Keep each caption paired with the specific source version. Unconfirmed files are linked only in the provenance section.
- Every method has a citation, goals, a mathematical scope and a form type. Use the scope field (matrix, tensor or related) and factor_target in JSON or pass scope to search_methods. A related method has a null factorization target. In both notation modes render each entry of `constraint_lines` on its own line. Split independent restrictions even when one sentence covers several. Keep the plain `constraints` text for search.

- [methods.json](methods.json) contains the searchable records and examples. Keep IDs stable for links and comparisons.
- [schema.json](schema.json) describes the versioned catalog. A missing phase-transition entry means there is no scoped result recorded here.
- [guide.json](guide.json) maps observations and goals to shortlists with explicit assumptions.
- [resources.json](resources.json) holds historical links grouped by topic. The catalog points to groups via `resource_group`.
- [llms.txt](llms.txt) explains retrieval. In compatible browsers the page registers read-only WebMCP tools `search_methods` and `get_methods`.

The site runs directly from GitHub Pages with relative URLs and no build step. For local testing, run `python3 -m http.server 8000` from the directory containing `index.html`. Run `node checks.mjs` to validate references between data files, examples of numerical reconstruction, and the read-only tool handlers. This uses a mock registry and does not check browser support.

The original Statcounter project runs once per document on the two published domains. Local previews do not request the counter.

### Background

A comprehensive, living document on state-of-the-art matrix factorization algorithms, implementations, and phase transitions.

---

This resource maps advanced matrix decomposition techniques that impose structural constraints (sparsity, low-rank, non-negativity) on unknown factors, with emphasis on methods exhibiting **phase transitions** - sharp boundaries where algorithms transition from failure to success. The first instance of this resource was started on [August 2011 on the Nuit Blanche blog](https://nuit-blanche.blogspot.com/2011/08/current-jungle-in-matrix-factorization.html).

### Contributing

Know of a decomposition or factorization technique or an implementation or a phase transition that's missing? [Open an issue](https://github.com/IgorCarron/welcome-to-the-matrix-factorization-jungle/issues/new/choose) and mention the paper reference (arxiv, bioxiv, DOI, techrxiv, etc....) where you found it, a brief description of the factorization or decomposition (a new one or one that has already been identified in the page), and ideally a link to code/repo. If you have identified a phase transition, please mention the article and the figure in which it is viewable (as a bound or as a graph).

### Topics Covered

- **[Preconditioners & Fast Multipole Methods](./#fast-solvers)** — five forward multipole methods, the inverse fast multipole method, a hierarchical H² inverse, ILU, incomplete Cholesky, block Jacobi, SPAI, H-matrices, H², HSS and butterfly factorization

- **Robust PCA & Stable PCA** - Separating low-rank from sparse components
- **Matrix Completion** - Netflix problem and nuclear norm minimization
- **Dictionary Learning** - Sparse coding and learned representations
- **Sparse PCA** - Sparse principal components
- **Non-negative Matrix Factorization (NMF)** - Parts-based representations
- **Archetypal Analysis** - Convex hull representations
- **Binary Matrix Factorization** - Discrete factor matrices
- **Compressed sensing, MMV and matrix sensing** - Sparse and low-rank recovery
- **Tensor Decompositions** - Higher-order factorizations
- **Neural Methods** - LoRA, autoencoders, implicit regularization
- **Graph Matching** - Correspondence problems

### About

This page was originally compiled by [Igor Carron](https://nuit-blanche.blogspot.com) | First announced on Nuit Blanche in August 2011
