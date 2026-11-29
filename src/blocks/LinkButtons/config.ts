import type { Block } from 'payload'

export const LinkButtonsBlock: Block = {
  slug: 'link-buttons',
  interfaceName: 'LinkButtonsBlock',
  labels: {
    singular: 'Link Buttons',
    plural: 'Link Buttons'
  },
  fields: [
    {
      name: 'buttons',
      type: 'array',
      required: true,
      minRows: 1,
      admin: {
        description:
          'Buttons that open external sites. They sit side by side when there is room and stack on narrow screens.'
      },
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'label',
              type: 'text',
              required: true,
              localized: true,
              admin: { description: 'Remember to provide all locales.' }
            },
            {
              name: 'url',
              type: 'text',
              required: true,
              admin: { description: 'Full address of the external site, starting with https://' },
              validate: (value: string | null | undefined) =>
                value && /^https?:\/\/\S+$/.test(value)
                  ? true
                  : 'Enter a full URL starting with http:// or https://'
            }
          ]
        },
        {
          name: 'color',
          type: 'select',
          defaultValue: 'green',
          options: [
            { label: 'Green', value: 'green' },
            { label: 'Dark blue', value: 'darkblue' },
            { label: 'Gold', value: 'gold' },
            { label: 'Beige', value: 'beige' },
            { label: 'Light blue', value: 'lightblue' },
            { label: 'Orange', value: 'orange' }
          ],
          admin: {
            condition: (_data, siblingData) => !siblingData?.image,
            description:
              'Color of the button. The text and the border get colors that suit it. Green when left empty.'
          }
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          admin: {
            description:
              'Optional own graphic for this button, e.g. a hand-drawn PNG with a transparent background. It replaces the colored oval and is stretched to the size of the button, with the label on top.'
          }
        },
        {
          name: 'hideLabel',
          label: 'The graphic already contains the text',
          type: 'checkbox',
          defaultValue: false,
          admin: {
            condition: (_data, siblingData) => !!siblingData?.image,
            description:
              'Shows the graphic alone, in its own proportions. The label is still needed: screen readers read it.'
          }
        }
      ]
    }
  ]
}
