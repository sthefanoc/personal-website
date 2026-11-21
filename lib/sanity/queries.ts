import { defineQuery } from 'next-sanity';
export const CONTENT_QUERY = defineQuery(
  `*[_type == $type && defined(slug.current) && slug.current != "" && (!defined(publishedAt) || dateTime(publishedAt) <= dateTime(now()))] | order(publishedAt desc){...,"slug":slug.current,"relatedPosts":relatedPosts[]->{_id,title,"slug":slug.current},"technologies":technologies[]->name,"tags":tags[]->title,"translations":*[_type == "translation.metadata" && references(^._id)][0].translations[].value->{language,"slug":slug.current}}`,
);
export const EXPERIENCE_QUERY = defineQuery(
  `*[_type == "experience"]|order(startDate desc){...,"technologies":technologies[]->name}`,
);
export const SETTINGS_QUERY = defineQuery(
  `*[_type == "siteSettings" && _id == "siteSettings"][0]{headline,shortBio,"cv":cv[]{language,"url":file.asset->url}}`,
);
export const TESTIMONIAL_QUERY = defineQuery(
  `*[_type == "testimonial" && language == $locale]{_id,name,role,company,quote}`,
);

export const QUALIFICATIONS_QUERY = defineQuery(
  `*[_type in ["education","certification"]]|order(period desc){_id,_type,title,institution,period,description,url,needsReview}`,
);
export const TECHNOLOGIES_QUERY = defineQuery(
  `*[_type == "technology" && defined(slug.current) && slug.current != ""]|order(name asc){_id,name,"slug":slug.current,category,proficiencyNote,description}`,
);
