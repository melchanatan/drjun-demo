import { tinaField } from "tinacms/dist/react";
import { Page, PageBlocks } from "../../tina/__generated__/types";
import { Hero } from "./hero";
import { Content } from "./content";
import { Features } from "./features";
import { Testimonial } from "./testimonial";
import { Video } from "./video";
import { Callout } from "./callout";
import { Stats } from "./stats";
import { CallToAction } from "./call-to-action";

// New Blocks
import { HeroImageCarousel } from "./hero-image-carousel";
import { TwoColText } from "./two-column-text";
import { ThreeColIconFeature } from "./three-col-icon-feature";
import { TextWide } from "./text-wide";
import { TeamThreeCol } from "./team-three-col";
import { FeaturesInline } from "./features-inline";
import { ThreeColImageText } from "./three-col-image-text";
import { TextButtonCenter } from "./text-button-center";
import { TableSpreadsheet } from "./table-spreadsheet";
import { ImageLeftTextButtonRight } from "./image-left-text-button-right";
import { ImageLeftTextRight } from "./image-left-text-right";
import { CarouselThreeCards } from "./carousel-three-cards";
import { TextButtonLeftImageRight } from "./text-button-left-image-right";
import { QuoteBlock } from "./quote";
import { FormLeftTextButtonRight } from "./form-left-text-button-right";
import { MapWide } from "./map-wide";
import { FaqAccordion } from "./faq-accordion";
import { ChartBlock } from "./chart";

export const Blocks = (props: Omit<Page, "id" | "_sys" | "_values">) => {
  if (!props.blocks) return null;
  return (
    <>
      {props.blocks.map(function (block, i) {
        return (
          <div key={i} data-tina-field={tinaField(block)}>
            <Block {...block} />
          </div>
        );
      })}
    </>
  );
};

const Block = (block: PageBlocks) => {
  switch (block.__typename) {
    case "PageBlocksFaqAccordion":
      return <FaqAccordion data={block} />;
    case "PageBlocksChartBlock":
      return <ChartBlock data={block} />;
    case "PageBlocksHeroImageCarousel":
      return <HeroImageCarousel data={block} />;
    case "PageBlocksTwoColText":
      return <TwoColText data={block} />;
    case "PageBlocksThreeColIconFeature":
      return <ThreeColIconFeature data={block} />;
    case "PageBlocksTextWide":
      return <TextWide data={block} />;
    case "PageBlocksTeamThreeCol":
      return <TeamThreeCol data={block} />;
    case "PageBlocksFeaturesInline":
      return <FeaturesInline data={block} />;
    case "PageBlocksThreeColImageText":
      return <ThreeColImageText data={block} />;
    case "PageBlocksTextButtonCenter":
      return <TextButtonCenter data={block} />;
    case "PageBlocksTableSpreadsheet":
      return <TableSpreadsheet data={block} />;
    case "PageBlocksImageLeftTextButtonRight":
      return <ImageLeftTextButtonRight data={block} />;
    case "PageBlocksImageLeftTextRight":
      return <ImageLeftTextRight data={block} />;
    case "PageBlocksCarouselThreeCards":
      return <CarouselThreeCards data={block} />;
    case "PageBlocksTextButtonLeftImageRight":
      return <TextButtonLeftImageRight data={block} />;
    case "PageBlocksQuote":
      return <QuoteBlock data={block} />;
    case "PageBlocksFormLeftTextButtonRight":
      return <FormLeftTextButtonRight data={block} />;
    case "PageBlocksMapWide":
      return <MapWide data={block} />;
    case "PageBlocksVideo":
      return <Video data={block} />;
    case "PageBlocksHero":
      return <Hero data={block} />;
    case "PageBlocksCallout":
      return <Callout data={block} />;
    case "PageBlocksStats":
      return <Stats data={block} />;
    case "PageBlocksContent":
      return <Content data={block} />;
    case "PageBlocksFeatures":
      return <Features data={block} />;
    case "PageBlocksTestimonial":
      return <Testimonial data={block} />;
    case "PageBlocksCta":
      return <CallToAction data={block} />;
    default:
      return null;
  }
};

