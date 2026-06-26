import type { Collection } from 'tinacms';
import { heroBlockSchema } from '@/components/blocks/hero';
import { contentBlockSchema } from '@/components/blocks/content';
import { testimonialBlockSchema } from '@/components/blocks/testimonial';
import { featureBlockSchema } from '@/components/blocks/features';
import { videoBlockSchema } from '@/components/blocks/video';
import { calloutBlockSchema } from '@/components/blocks/callout';
import { statsBlockSchema } from '@/components/blocks/stats';
import { ctaBlockSchema } from '@/components/blocks/call-to-action';

// New blocks
import { heroImageCarouselBlockSchema } from '@/components/blocks/hero-image-carousel';
import { twoColTextBlockSchema } from '@/components/blocks/two-column-text';
import { threeColIconFeatureBlockSchema } from '@/components/blocks/three-col-icon-feature';
import { textWideBlockSchema } from '@/components/blocks/text-wide';
import { teamThreeColBlockSchema } from '@/components/blocks/team-three-col';
import { featuresInlineBlockSchema } from '@/components/blocks/features-inline';
import { threeColImageTextBlockSchema } from '@/components/blocks/three-col-image-text';
import { textButtonCenterBlockSchema } from '@/components/blocks/text-button-center';
import { tableSpreadsheetBlockSchema } from '@/components/blocks/table-spreadsheet';
import { imageLeftTextButtonRightBlockSchema } from '@/components/blocks/image-left-text-button-right';
import { imageLeftTextRightBlockSchema } from '@/components/blocks/image-left-text-right';
import { carouselThreeCardsBlockSchema } from '@/components/blocks/carousel-three-cards';
import { textButtonLeftImageRightBlockSchema } from '@/components/blocks/text-button-left-image-right';
import { quoteBlockSchema } from '@/components/blocks/quote';
import { formLeftTextButtonRightBlockSchema } from '@/components/blocks/form-left-text-button-right';
import { mapWideBlockSchema } from '@/components/blocks/map-wide';
import { faqAccordionBlockSchema } from '@/components/blocks/faq-accordion';
import { chartBlockSchema } from '@/components/blocks/chart';

const Page: Collection = {
  label: 'Pages',
  name: 'page',
  path: 'content/pages',
  format: 'mdx',
  ui: {
    router: ({ document }) => {
      const filepath = document._sys.breadcrumbs.join('/');
      if (filepath === 'home') {
        return '/';
      }
      return `/${filepath}`;
    },
  },
  fields: [
    {
      type: 'object',
      list: true,
      name: 'blocks',
      label: 'Sections',
      ui: {
        visualSelector: true,
      },
      templates: [
        faqAccordionBlockSchema as any,
        chartBlockSchema as any,
        heroImageCarouselBlockSchema as any,
        twoColTextBlockSchema as any,
        threeColIconFeatureBlockSchema as any,
        textWideBlockSchema as any,
        teamThreeColBlockSchema as any,
        featuresInlineBlockSchema as any,
        threeColImageTextBlockSchema as any,
        textButtonCenterBlockSchema as any,
        tableSpreadsheetBlockSchema as any,
        imageLeftTextButtonRightBlockSchema as any,
        imageLeftTextRightBlockSchema as any,
        carouselThreeCardsBlockSchema as any,
        textButtonLeftImageRightBlockSchema as any,
        quoteBlockSchema as any,
        formLeftTextButtonRightBlockSchema as any,
        mapWideBlockSchema as any,
        heroBlockSchema,
        calloutBlockSchema,
        featureBlockSchema,
        statsBlockSchema,
        ctaBlockSchema,
        contentBlockSchema,
        testimonialBlockSchema,
        videoBlockSchema,
      ],
    },
  ],
};

export default Page;

