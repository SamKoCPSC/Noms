# NOMS-016 · Recipe JSON v4

Noms reads and writes only `noms.recipe.json` files with version `4`, snapshot schema
`noms.recipe.snapshot.v4`, recipe scope and image mode `references`. A
[collection file](NOMS-016-collection-json-v1.md) keeps its own envelope version
and uses the same recipe parser for every embedded recipe.

Each ingredient, substitute, method step and nested step has a UUID in `id`.
A step may list `inputs` that reference primary ingredients or earlier steps
in the same snapshot. Empty input lists are omitted. See the
[visual recipe flow plan](../implementation-plans/NOMS-019-visual-recipe-flow.md)
for an example and validation rules.

The SHA-256 digest covers the JCS-canonicalized snapshot, including IDs, input
references, image URLs and edit metadata. Noms rejects unsupported versions,
missing IDs and invalid references before creating a draft. It never generates
IDs to repair an imported file.

The [image checks and permissions](NOMS-016-json-portability-v3.md#image-checks-and-permissions)
still apply. Import creates a private draft and preserves recipe-local IDs.
The source recipe ID does not grant access to stored images.
