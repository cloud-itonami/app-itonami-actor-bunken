<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-actor-bunken — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-actor-bunken-v1`
- **Display Name**: Bunken Bibliographic Knowledge Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `actorBunkenBibliographicKnowledgeToRepositoryAnchor` -> `gov.RepositoryAnchor`, `actorBunkenBibliographicKnowledgeToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `BunkenRecord` (PK: `entityId`) — A discovered public library or archive record subject to cross-scheme reconciliation.
- `IdentifierScheme` (PK: `entityId`) — A registered bibliographic identifier scheme such as NDL, NCID, LCCN, OCLC, VIAF, ISBN, DOI, or ARK.
- `IdentifierAssignment` (PK: `entityId`) — A concrete identifier value assigned to a bibliographic record under a specific scheme.
- `KnowledgeBoundary` (PK: `entityId`) — A governed boundary that constrains the bibliographic knowledge scope of the actor, separating it from religious Charter and Council domains.
- `ReconciliationEvent` (PK: `entityId`) — An auditable event capturing a cross-scheme identifier reconciliation attempt or outcome.
- `ActorManifest` (PK: `entityId`) — The governed manifest document describing the actor's identity, capabilities, and compatibility identities.
