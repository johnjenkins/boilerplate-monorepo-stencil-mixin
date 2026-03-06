import { Component, h, Host, Mixin, Prop } from '@stencil/core';
import { exampleFactory } from '@boilerplate-stencil/core/mixins/example';

@Component({
  tag: 'mixin-external',
  styleUrl: 'mixin-external.pcss',
  shadow: true
})
export class MixinExternal extends Mixin(exampleFactory) {
  @Prop() defaultText: string = 'Default Text';
  render() {
    return <Host>
      Default Prop (defaultText): {this.defaultText}
      <br />
      Mixin Prop (mixinText): {this.mixinText}
    </Host>;
  }
}
