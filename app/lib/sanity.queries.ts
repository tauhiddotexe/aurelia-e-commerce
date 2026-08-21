import groq from 'groq';

export const ARTICLES_QUERY = groq`
  *[_type == "article"] | order(publishedAt desc) {
    _id,
    title,
    slug,
    excerpt,
    publishedAt,
    author->{
      name,
      image
    },
    category,
    mainImage{
      asset->{
        url,
        metadata {
          dimensions
        }
      },
      alt
    }
  }
`;

export const ARTICLE_QUERY = groq`
  *[_type == "article" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    excerpt,
    publishedAt,
    author->{
      name,
      image,
      bio
    },
    category,
    body,
    mainImage{
      asset->{
        url,
        metadata {
          dimensions
        }
      },
      alt
    },
    seo {
      title,
      description,
      image
    }
  }
`;

export const COLLECTION_PAGE_QUERY = groq`
  *[_type == "collection" && slug.current == $handle][0] {
    _id,
    title,
    slug,
    description,
    heroImage{
      asset->{
        url,
        metadata {
          dimensions
        }
      },
      alt
    },
    seo {
      title,
      description,
      image
    }
  }
`;

export const DESIGNERS_QUERY = groq`
  *[_type == "designer"] | order(name asc) {
    _id,
    name,
    slug,
    image{
      asset->{
        url,
        metadata {
          dimensions
        }
      },
      alt
    },
    bio,
    location
  }
`;

export const DESIGNER_QUERY = groq`
  *[_type == "designer" && slug.current == $slug][0] {
    _id,
    name,
    slug,
    image{
      asset->{
        url,
        metadata {
          dimensions
        }
      },
      alt
    },
    bio,
    location,
    website
  }
`;

export const PAGES_QUERY = groq`
  *[_type == "page" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    sections[] {
      ...,
      _type == "hero" => {
        headline,
        subheadline,
        ctaText,
        ctaLink,
        image {
          asset->{
            url
          },
          alt
        }
      },
      _type == "manifesto" => {
        text,
        attribution
      },
      _type == "bento" => {
        items[] {
          title,
          description,
          image {
            asset->{
              url
            },
            alt
          },
          link
        }
      }
    },
    seo {
      title,
      description,
      image
    }
  }
`;
