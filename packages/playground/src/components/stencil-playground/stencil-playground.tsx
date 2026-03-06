import { Component, h, Host } from '@stencil/core';

@Component({
  tag: 'stencil-playground',
  styleUrl: 'stencil-playground.pcss',
  shadow: true
})
export class StencilPlayground {
  render() {
    return (
      <Host>
        <fieldset>
          <legend>External Mixin in internal component</legend>
          <mixin-external mixin-text="Example Text" />
        </fieldset>
        <fieldset>
          <legend>External component</legend>
          <example-with-mixin text="Hello from prop!" mixinText="Hello from mixin!" />
        </fieldset>
      </Host>
    );
  }
}
