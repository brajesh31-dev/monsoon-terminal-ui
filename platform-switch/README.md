# Platform Switch

Stage a platform without changing the confirmed platform, then apply or cancel.

Value is A, B or C, initially A unless the initial value attribute is supplied. Going from staged to confirmed emits {platform,previous}. Staging and canceling emit no change.

Listen for composed, bubbling `monsoon-change` on the element or an ancestor. Programmatic setters are silent. Serve the demo over HTTP. The package is `@brajesh31-dev/monsoon-terminal-ui-platform-switch` once published.
