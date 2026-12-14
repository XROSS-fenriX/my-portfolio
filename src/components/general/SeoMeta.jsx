import { site } from "../../data/site";

function SeoMeta({ title, description }) {
  const fullTitle = title
    ? `${title} | ${site.ownerName}`
    : `${site.ownerName} — ${site.role}`;

  return (
    <>
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
    </>
  );
}

export default SeoMeta;
