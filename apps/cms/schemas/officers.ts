import { UsersIcon } from "@sanity/icons/Users";
import {
  orderRankField,
  orderRankOrdering,
} from "@sanity/orderable-document-list";
import { defineArrayMember, defineField, defineType } from "sanity";

const Officers = defineType({
  icon: UsersIcon,
  name: "officers",
  orderings: [orderRankOrdering],
  title: "Club Officers",
  type: "document",
  fields: [
    defineField({ name: "role", title: "Role", type: "string" }),
    defineField({
      description:
        "The role’s own address, e.g. captain@sudburyrowingclub.org.uk. Messages sent through the website go here.",
      name: "email",
      title: "Email",
      type: "string",
      validation: (Rule) => Rule.email(),
    }),

    defineField({
      description:
        "Leave this empty if the role is vacant. The website will show “TBA”.",
      name: "occupants",
      title: "Occupants",
      type: "array",
      of: [
        defineArrayMember({
          to: [{ type: "person" } as const],
          type: "reference",
        }),
      ],
    }),

    defineField({
      name: "description",
      rows: 2,
      title: "Role description",
      type: "text",
      validation: (Rule) => Rule.max(175),
    }),
    defineField({ name: "image", type: "figure" }),
    orderRankField({ type: "officers" }),
  ],

  preview: {
    prepare(selection) {
      const { title, first0, surname0, first1, surname1, media } = selection;

      const names = [
        first0 && `${first0} ${surname0}`,
        first1 && `${first1} ${surname1}`,
      ]
        .filter(Boolean)
        .join(" and ");

      return {
        subtitle: names || "Vacant",
        title: title,
        media,
      };
    },
    select: {
      first0: "occupants.0.firstName",
      first1: "occupants.1.firstName",
      media: "occupants.0.image.image",
      surname0: "occupants.0.surname",
      surname1: "occupants.1.surname",
      title: "role",
    },
  },
});

export default Officers;
