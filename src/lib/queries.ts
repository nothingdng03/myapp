import { gql } from 'graphql-request';

export const VIDEO_FIELDS_FRAGMENT = gql`
  fragment VideoFields on Post {
    id
    databaseId
    title
    slug
    date
    excerpt
    featuredImage {
      node {
        sourceUrl
      }
    }
    videoDetailsCustom {
      video_code
      duration
      views
      video_trending
      is_uncensored
      has_vietsub
      is_editor_choice
      video_likes
      parsed_urls {
        name
        url
      }
    }
    actors {
      nodes {
        id
        name
        slug
      }
    }
  }
`;

export const ACTOR_FIELDS_FRAGMENT = gql`
  fragment ActorFields on Actor {
    id
    databaseId
    name
    slug
    count
    actorProfileCustom {
      ranking
      total_videos
      total_views
      average_rating
      verified
      real_name
      japanese_name
      avatar_url
      cover_url
      birthday
      trending_status
    }

  }
`;

export const GET_HOMEPAGE_DATA = gql`
  ${VIDEO_FIELDS_FRAGMENT}
  query GetHomepageData {
    trendingVideos: posts(where: { orderby: { field: DATE, order: DESC } }, first: 10) {
      nodes {
        ...VideoFields
      }
    }
    latestVideos: posts(where: { orderby: { field: DATE, order: DESC } }, first: 24) {
      nodes {
        ...VideoFields
      }
    }
  }
`;

export const GET_VIDEO_BY_SLUG = gql`
  ${VIDEO_FIELDS_FRAGMENT}
  ${ACTOR_FIELDS_FRAGMENT}
  query GetVideoBySlug($slug: ID!) {
    post(id: $slug, idType: SLUG) {
      ...VideoFields
      content
      videoDetailsCustom {
        phim_url
        gallery
      }
      relatedVideos {
        nodes {
          ...VideoFields
        }
      }

      actors {
        nodes {
          ...ActorFields
        }
      }
      categories {
        nodes {
          name
          slug
        }
      }
      tags {
        nodes {
          name
          slug
        }
      }
    }
  }
`;

export const GET_ACTOR_BY_SLUG = gql`
  ${ACTOR_FIELDS_FRAGMENT}
  ${VIDEO_FIELDS_FRAGMENT}
  query GetActorBySlug($slug: ID!) {
    actor(id: $slug, idType: SLUG) {
      ...ActorFields
      description
      actorProfileCustom {
        career_start
        retirement_year
        height
        measurements
        blood_type
        country
        title
        follow_rate
        studios {
          studio_name
        }
        social_links {
          platform
          url
        }
        achievements_timeline {
          year
          title
          description
        }
        awards_list {
          name
          year
          category
        }
        gallery
        featured_video {
          ...VideoFields
        }
      }
      posts(first: 24) {
        nodes {
          ...VideoFields
        }
      }
    }
  }
`;

export const GET_ACTORS = gql`
  ${ACTOR_FIELDS_FRAGMENT}
  query GetActors($first: Int, $after: String, $last: Int, $before: String) {
    actors(first: $first, after: $after, last: $last, before: $before) {
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
      nodes {
        ...ActorFields
      }
    }
  }
`;

export const GET_PAGE_BY_SLUG = gql`
  query GetPageBySlug($slug: ID!) {
    page(id: $slug, idType: URI) {
      id
      title
      content
      date
      featuredImage {
        node {
          sourceUrl
        }
      }
    }
  }
`;

export const GET_CATEGORY_BY_SLUG = gql`
  ${VIDEO_FIELDS_FRAGMENT}
  query GetCategoryBySlug($slug: ID!, $first: Int, $after: String, $last: Int, $before: String) {
    category(id: $slug, idType: SLUG) {
      id
      name
      slug
      description
      posts(first: $first, after: $after, last: $last, before: $before) {
        pageInfo {
          hasNextPage
          hasPreviousPage
          startCursor
          endCursor
        }
        nodes {
          ...VideoFields
        }
      }
    }
  }
`;

export const GET_TAG_BY_SLUG = gql`
  ${VIDEO_FIELDS_FRAGMENT}
  query GetTagBySlug($slug: ID!, $first: Int, $after: String, $last: Int, $before: String) {
    tag(id: $slug, idType: SLUG) {
      id
      name
      slug
      description
      posts(first: $first, after: $after, last: $last, before: $before) {
        pageInfo {
          hasNextPage
          hasPreviousPage
          startCursor
          endCursor
        }
        nodes {
          ...VideoFields
        }
      }
    }
  }
`;
export const SEARCH_VIDEOS = gql`
  ${VIDEO_FIELDS_FRAGMENT}
  query SearchVideos($search: String, $first: Int, $after: String, $last: Int, $before: String) {
    posts(where: { search: $search }, first: $first, after: $after, last: $last, before: $before) {
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
      nodes {
        ...VideoFields
      }
    }
  }
`;

export const GET_TRENDING_VIDEOS = gql`
  ${VIDEO_FIELDS_FRAGMENT}
  query GetTrendingVideos($first: Int, $after: String, $last: Int, $before: String) {
    posts(where: { orderby: { field: DATE, order: DESC } }, first: $first, after: $after, last: $last, before: $before) {
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
      nodes {
        ...VideoFields
      }
    }
  }
`;

export const GET_ALL_CATEGORIES = gql`
  query GetAllCategories {
    categories(first: 100) {
      nodes {
        id
        name
        slug
        count
        description
      }
    }
  }
`;
