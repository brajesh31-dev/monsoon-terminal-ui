# Monsoon Terminal architecture

The tools are independent native browser modules. The gallery imports the same three modules as the standalone demos. The sample services exist only in local memory; there is no live dispatcher or data backend.

~~~mermaid
flowchart LR
  Insert[Native insert / reorder] --> Queue[Commit ordered queue]
  Drag[Capture a grip] --> Preview[Preview candidate order]
  Preview -->|release| Queue
  Preview -->|cancel| Previous[Restore committed sequence]
  Queue --> Role[Expose Ready and Waiting state]
  Queue --> Art[Animate split-flap take-up, pivot and settle]
  Platform[Stage a new platform] -->|apply| Published[Change confirmed platform]
  Platform -->|cancel| Confirmed[Keep the confirmed platform]
~~~

The native state and composed events update first; split-flap motion is decorative. The margin tool derives one numeric result from the example time budget and does not change the queue. Platform staging does not dispatch or reorder services. Reduced motion preserves the same state and event timing.

## Event and state boundaries

Each control owns its temporary input state. A host application should persist only the values it receives through the public `monsoon-change` event, not a visual half-flap, pointer target, or staged platform.

| Control | Preview state | Committed state | Cross-control effects |
| --- | --- | --- | --- |
| Dispatch Queue | Candidate ordering under the captured pointer | Ordered services, Ready head and last dispatched ID | None; a reorder does not change the margin or platform. |
| Connection Margin | Current native input values | Example interval minus walking time and the fixed two-minute buffer | None; the tool does not read a timetable. |
| Platform Switch | Proposed platform awaiting a decision | Last confirmed platform | None; Apply does not dispatch a service. |

A cancelled grip restores the previous ordering; Cancel in the platform control discards only the proposal. Programmatic assignments are silent. Keyboard and reduced-motion environments see the same committed state and event timing as pointer users.

## Integration and verification boundaries

The root entry registers all three components. An individual package registers only its own tag and bundles its own artwork. Import custom element modules on the client, use the exact supported event fields in [Interaction and APIs](INTERACTION.md), and keep transport schedules, saved preferences and authentication in the host app if you need them.

Pages copies a defined set of project files and writes `version.json` using the verified `GITHUB_SHA`. The live marker identifies the gallery build only. It does not prove that a scoped package or GitHub Release was published. [Release checks](../RELEASE.md) treats those delivery channels independently.
