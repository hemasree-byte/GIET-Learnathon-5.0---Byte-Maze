declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}
}

declare module 'bits-ui' {
	export const AlertDialog: {
		Root: any;
		Trigger: any;
		Portal: any;
		Content: any;
		Overlay: any;
		Header: any;
		Footer: any;
		Title: any;
		Description: any;
		Action: any;
		Cancel: any;
		[key: string]: any;
	};
	export namespace AlertDialog {
		export type RootProps = any;
		export type ActionProps = any;
		export type CancelProps = any;
		export type ContentProps = any;
		export type DescriptionProps = any;
		export type FooterProps = any;
		export type HeaderProps = any;
		export type OverlayProps = any;
		export type PortalProps = any;
		export type TitleProps = any;
		export type TriggerProps = any;
	}

	export const Dialog: {
		Root: any;
		Trigger: any;
		Portal: any;
		Content: any;
		Overlay: any;
		Header: any;
		Footer: any;
		Title: any;
		Description: any;
		Close: any;
		[key: string]: any;
	};
	export namespace Dialog {
		export type RootProps = any;
		export type CloseProps = any;
		export type ContentProps = any;
		export type DescriptionProps = any;
		export type FooterProps = any;
		export type HeaderProps = any;
		export type OverlayProps = any;
		export type PortalProps = any;
		export type TitleProps = any;
		export type TriggerProps = any;
	}

	export const DropdownMenu: {
		Root: any;
		Trigger: any;
		Portal: any;
		Content: any;
		Group: any;
		GroupHeading: any;
		Item: any;
		CheckboxGroup: any;
		CheckboxItem: any;
		RadioGroup: any;
		RadioItem: any;
		Separator: any;
		Sub: any;
		SubTrigger: any;
		SubContent: any;
		[key: string]: any;
	};
	export namespace DropdownMenu {
		export type RootProps = any;
		export type CheckboxGroupProps = any;
		export type CheckboxItemProps = any;
		export type ContentProps = any;
		export type GroupHeadingProps = any;
		export type GroupProps = any;
		export type ItemProps = any;
		export type PortalProps = any;
		export type RadioGroupProps = any;
		export type RadioItemProps = any;
		export type SeparatorProps = any;
		export type SubContentProps = any;
		export type SubProps = any;
		export type SubTriggerProps = any;
		export type TriggerProps = any;
	}

	export const Label: {
		Root: any;
		[key: string]: any;
	};
	export namespace Label {
		export type RootProps = any;
	}

	export const Select: {
		Root: any;
		Trigger: any;
		Portal: any;
		Content: any;
		Viewport: any;
		Group: any;
		GroupHeading: any;
		Item: any;
		ScrollDownButton: any;
		ScrollUpButton: any;
		Separator: any;
		[key: string]: any;
	};
	export namespace Select {
		export type RootProps = any;
		export type ContentProps = any;
		export type GroupHeadingProps = any;
		export type GroupProps = any;
		export type ItemProps = any;
		export type PortalProps = any;
		export type ScrollDownButtonProps = any;
		export type ScrollUpButtonProps = any;
		export type SeparatorProps = any;
		export type TriggerProps = any;
	}

	export const Separator: {
		Root: any;
		[key: string]: any;
	};
	export namespace Separator {
		export type RootProps = any;
	}
	export type Separator = any;

	const bits: Record<string, any>;
	export default bits;
}

declare module 'svelte-sonner' {
	export type ToasterProps = any;
	export const Toaster: any;
	export const toast: any;
	export const [key: string]: any;
}

declare module '@lucide/svelte/icons/*' {
	const component: any;
	export default component;
}

declare module '@lucide/svelte' {
	const content: any;
	export default content;
	export const [key: string]: any;
}

