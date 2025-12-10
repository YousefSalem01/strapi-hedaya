import type { Schema, Struct } from '@strapi/strapi';

export interface FaqFaqItem extends Struct.ComponentSchema {
  collectionName: 'components_faq_faq_items';
  info: {
    description: 'Single question and answer pair';
    displayName: 'FAQ Item';
  };
  attributes: {
    answer: Schema.Attribute.Text & Schema.Attribute.Required;
    question: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface FooterLinkItem extends Struct.ComponentSchema {
  collectionName: 'components_footer_links';
  info: {
    description: 'Footer navigation link';
    displayName: 'Link Item';
  };
  attributes: {
    href: Schema.Attribute.String & Schema.Attribute.Required;
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface FooterSocialLink extends Struct.ComponentSchema {
  collectionName: 'components_footer_social_links';
  info: {
    description: 'Footer social media link';
    displayName: 'Social Link';
  };
  attributes: {
    icon: Schema.Attribute.String & Schema.Attribute.DefaultTo<'\uD83D\uDCAC'>;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface FooterStatItem extends Struct.ComponentSchema {
  collectionName: 'components_footer_stats';
  info: {
    description: 'Footer trust badge statistic';
    displayName: 'Footer Stat';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    number: Schema.Attribute.Integer & Schema.Attribute.Required;
  };
}

export interface HeroHighlightItem extends Struct.ComponentSchema {
  collectionName: 'components_hero_highlight_items';
  info: {
    description: 'Hero section highlight badge';
    displayName: 'Highlight Item';
  };
  attributes: {
    text: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface PricingFeature extends Struct.ComponentSchema {
  collectionName: 'components_pricing_features';
  info: {
    description: 'Single feature in pricing plan';
    displayName: 'Pricing Feature';
  };
  attributes: {
    included: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    text: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface PricingPricingPlan extends Struct.ComponentSchema {
  collectionName: 'components_pricing_plans';
  info: {
    description: 'Single pricing plan/package';
    displayName: 'Pricing Plan';
  };
  attributes: {
    badge: Schema.Attribute.String;
    badgeBgColor: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'#F4A825'>;
    ctaLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'\u0627\u062D\u062C\u0632 \u0627\u0644\u0622\u0646'>;
    description: Schema.Attribute.Text;
    features: Schema.Attribute.Component<'pricing.feature', true>;
    highlight: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    originalPrice: Schema.Attribute.String;
    price: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ProgrammesHighlight extends Struct.ComponentSchema {
  collectionName: 'components_programmes_highlights';
  info: {
    description: 'Single programme highlight point';
    displayName: 'Programme Highlight';
  };
  attributes: {
    text: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ProgrammesProgrammeItem extends Struct.ComponentSchema {
  collectionName: 'components_programmes_items';
  info: {
    description: 'Educational programme card';
    displayName: 'Programme Item';
  };
  attributes: {
    ctaLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'\u0627\u0628\u062F\u0623 \u0627\u0644\u0622\u0646'>;
    duration: Schema.Attribute.String;
    highlights: Schema.Attribute.Component<'programmes.highlight', true>;
    iconBgColor: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'#0F5132'>;
    level: Schema.Attribute.String & Schema.Attribute.Required;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    shortDescription: Schema.Attribute.Text;
  };
}

export interface SharedMedia extends Struct.ComponentSchema {
  collectionName: 'components_shared_media';
  info: {
    displayName: 'Media';
    icon: 'file-video';
  };
  attributes: {
    file: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
  };
}

export interface SharedQuote extends Struct.ComponentSchema {
  collectionName: 'components_shared_quotes';
  info: {
    displayName: 'Quote';
    icon: 'indent';
  };
  attributes: {
    body: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SharedRichText extends Struct.ComponentSchema {
  collectionName: 'components_shared_rich_texts';
  info: {
    description: '';
    displayName: 'Rich text';
    icon: 'align-justify';
  };
  attributes: {
    body: Schema.Attribute.RichText;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    description: '';
    displayName: 'Seo';
    icon: 'allergies';
    name: 'Seo';
  };
  attributes: {
    metaDescription: Schema.Attribute.Text & Schema.Attribute.Required;
    metaTitle: Schema.Attribute.String & Schema.Attribute.Required;
    shareImage: Schema.Attribute.Media<'images'>;
  };
}

export interface SharedSlider extends Struct.ComponentSchema {
  collectionName: 'components_shared_sliders';
  info: {
    description: '';
    displayName: 'Slider';
    icon: 'address-book';
  };
  attributes: {
    files: Schema.Attribute.Media<'images', true>;
  };
}

export interface TestimonialsStatItem extends Struct.ComponentSchema {
  collectionName: 'components_testimonials_stats';
  info: {
    description: 'Statistics number display';
    displayName: 'Stat Item';
  };
  attributes: {
    icon: Schema.Attribute.String & Schema.Attribute.DefaultTo<'users'>;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    number: Schema.Attribute.Integer & Schema.Attribute.Required;
  };
}

export interface TestimonialsTestimonialItem extends Struct.ComponentSchema {
  collectionName: 'components_testimonials_items';
  info: {
    description: 'Single testimonial/review';
    displayName: 'Testimonial Item';
  };
  attributes: {
    avatar: Schema.Attribute.Media<'images'>;
    highlight: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    rating: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          max: 5;
          min: 1;
        },
        number
      > &
      Schema.Attribute.DefaultTo<5>;
    role: Schema.Attribute.String & Schema.Attribute.Required;
    text: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface WhyChooseUsFeatureItem extends Struct.ComponentSchema {
  collectionName: 'components_why_feature_items';
  info: {
    description: 'Why choose us feature card';
    displayName: 'Feature Item';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    icon: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'star_check'>;
    iconBgColor: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'#0F5132'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'faq.faq-item': FaqFaqItem;
      'footer.link-item': FooterLinkItem;
      'footer.social-link': FooterSocialLink;
      'footer.stat-item': FooterStatItem;
      'hero.highlight-item': HeroHighlightItem;
      'pricing.feature': PricingFeature;
      'pricing.pricing-plan': PricingPricingPlan;
      'programmes.highlight': ProgrammesHighlight;
      'programmes.programme-item': ProgrammesProgrammeItem;
      'shared.media': SharedMedia;
      'shared.quote': SharedQuote;
      'shared.rich-text': SharedRichText;
      'shared.seo': SharedSeo;
      'shared.slider': SharedSlider;
      'testimonials.stat-item': TestimonialsStatItem;
      'testimonials.testimonial-item': TestimonialsTestimonialItem;
      'why-choose-us.feature-item': WhyChooseUsFeatureItem;
    }
  }
}
