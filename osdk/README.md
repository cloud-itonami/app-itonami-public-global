<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-public-global — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-public-global-v1`
- **Display Name**: Global Resource Flow Intelligence
- **Verification State**: `confirmed`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `globalResourceFlowToRepositoryAnchor` -> `gov.RepositoryAnchor`, `globalResourceFlowToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `ResourceRecord` (PK: `entityId`) — A globally catalogued natural or synthetic resource tracked across regions and years.
- `ResourceFlow` (PK: `entityId`) — A time-series flow record connecting a resource to a region and year, used for visualization and trend analysis.
- `SystemModel` (PK: `entityId`) — A systems-thinking model that captures feedback loops, stocks, and flows within a resource domain.
- `MilestoneRecord` (PK: `entityId`) — A tracked milestone in the project lifecycle, used for scheduler and governance tracking.
- `CitationReceipt` (PK: `entityId`) — A provenance receipt linking a data point or flow to an external source, with verification status.
