import type { PortableTextComponents } from "@portabletext/react";
import { OEmbed } from "@/components/oembed/oembed";
import {
  PortableText as BasePortableText,
  type WrappedPortableTextProps,
} from "./portable-text";

const serverTypes: PortableTextComponents["types"] = {
  oembed: ({ value }) => <OEmbed url={value?.url} />,
};

export const PortableText = (props: WrappedPortableTextProps) => (
  <BasePortableText extraTypes={serverTypes} {...props} />
);
