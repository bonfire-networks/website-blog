const EleventyFetch = require("@11ty/eleventy-fetch");
const matter = require('gray-matter');

module.exports = {
  tags: ["posts"],
  layout: "layouts/post.njk",
  eleventyComputed: {
    /**
     * Bonfire post id of a post syndicated from Bonfire, or false.
     *
     * These posts already have a thread on Bonfire, so the Telling (data-post-id in post.njk) and the activity+json link (base.njk) target it by id instead of creating a second thread keyed to this page's URL. Splitting on the shared "/markdown/" segment covers both /post/markdown/<id> and /discussion/markdown/<id>.
     *
     * @param {object} data Eleventy data cascade for the page.
     * @returns {string|false} The id, e.g. "01K0V1SMG2934JRQC59EQMN620".
     */
    tellingPostId: (data) => {
      const url = data.remoteUrl;
      if (!url || !url.includes("/markdown/")) return false;
      return url.split("/markdown/")[1].split(/[?#/]/)[0] || false;
    },

    // Fetch remote content if remoteUrl is specified

    canonicalUrl: async (data) => {
      if (data.remoteUrl && !data.canonicalUrl) {
        const parsed = await fetchRemotePostWithMetadata(data.remoteUrl);
        return (parsed?.data?.uri || data.uri || data.remoteUrl).replace('.md', '').replace('/post/markdown/', '/post/');
      }
      return data.canonicalUrl;
    },

    title: async (data) => {
      if (data.remoteUrl && !data.title) {
        const parsed = await fetchRemotePostWithMetadata(data.remoteUrl);
        return parsed?.data?.title || data.title;
      }
      return data.title;
    },
    
    description: async (data) => {
      if (data.remoteUrl && !data.description) {
        const parsed = await fetchRemotePostWithMetadata(data.remoteUrl);
        // If remote description is empty, use first 240 chars of content
        if (!parsed?.data?.description && parsed?.content) {
          // Strip markdown and get first 240 chars
          const plainText = parsed.content
            .replace(/#{1,6}\s+/g, '') // Remove headers
            .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') // Remove links
            .replace(/[*_~`]/g, '') // Remove formatting
            .replace(/\n+/g, ' ') // Replace newlines with spaces
            .replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&') // Decode entities: the page escapes the text itself
            .trim();
          return plainText.substring(0, 240) + (plainText.length > 240 ? '...' : '');
        }
        return parsed?.data?.description || data.description;
      }
      return data.description;
    },
    
    date: async (data) => {
      if (data.remoteUrl && !data.date) {
        const parsed = await fetchRemotePostWithMetadata(data.remoteUrl);
        const remoteDate = parsed?.data?.date;

        // If we have a remote date, convert it to a proper Date object
        if (remoteDate) {
          // Handle various date formats
          if (remoteDate instanceof Date) {
            return remoteDate;
          } else if (typeof remoteDate === 'string') {
            return new Date(remoteDate);
          } 
        }
      }

      // If data.date exists, ensure it's a proper Date object
      if (data.date) {
        if (data.date instanceof Date) {
          return data.date;
        } else if (typeof data.date === 'string') {
          return new Date(data.date);
        }
      }

      console.log("Could not prepare date - Ultimate fallback current date");
      return new Date();
    },
    
    author: async (data) => {
      if (data.remoteUrl && !data.author) {
        const parsed = await fetchRemotePostWithMetadata(data.remoteUrl);
        return parsed?.data?.author || data.author;
      }
      return data.author;
    },
    
    tags: async (data) => {
      if (data.remoteUrl && data.tags && data.tags.length === 1 && data.tags[0] === "posts") {
        const parsed = await fetchRemotePostWithMetadata(data.remoteUrl);
        if (parsed?.data?.tags && Array.isArray(parsed.data.tags)) {
          return ["posts", ...parsed.data.tags];
        }
        return ["posts"];
      }
      return data.tags;
    },
    
    // Generate permalink from title if not specified
    permalink: async (data) => {
      if (data.permalink) return data.permalink;
      
      let title = data.title;
      if (data.remoteUrl && !title) {
        const parsed = await fetchRemotePostWithMetadata(data.remoteUrl);
        title = parsed?.data?.title;
      }
      
      if (title) {
        const slug = title.toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '');
        return `/posts/${slug}/`;
      }
      return data.permalink;
    },
    
    image: async (data) => {
      if (data.remoteUrl && !data.image) {
        const parsed = await fetchRemotePostWithMetadata(data.remoteUrl);
        // The path is relative to the server the post comes from, not to this site.
        return parsed?.data?.image ? new URL(parsed.data.image, data.remoteUrl).href : "/img/banner.png";
      }
      return data.image || "/img/banner.png";
    }
  }
};

async function fetchRemotePostWithMetadata(url) {
  try {
    const content = await EleventyFetch(url, {
      duration: "1d",
      type: "text",
    });
    
    if (!content) {
      return null;
    }
    
    // Fix YAML issues: empty values and unquoted strings with colons
    const fixedContent = content.replace(/^(title:\s*)(.+)$/m, (match, prefix, title) => {
      // Quote title if it contains a colon
      if (title.includes(':') && !title.startsWith('"') && !title.startsWith("'")) {
        return `${prefix}"${title}"`;
      }
      return match;
    });
    
    const parsed = matter(fixedContent);
    return parsed;
  } catch (error) {
    console.error(`Error fetching remote content from ${url}:`, error);
    return null;
  }
}