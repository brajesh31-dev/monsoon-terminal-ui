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
