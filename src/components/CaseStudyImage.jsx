import aboutImage from '../assests/img/about-img.png';
import grcImage from '../assests/img/grc image.jpg';
import microsoftImage from '../assests/img/m.png';
import identityImage from '../assests/img/cybersecurity img.jpg';
import transformationImage from '../assests/img/pngtree-digital-transformation-and-holographic-technology-with-business-icons-image_16977359.jpg';

export const caseStudyImages = {
  cybersecurity: aboutImage,
  grc: grcImage,
  microsoft: microsoftImage,
  identity: identityImage,
  transformation: transformationImage,
};

const fallbackImages = {
  Cybersecurity: aboutImage,
  'GRC & Compliance': grcImage,
  'Microsoft Enablement': microsoftImage,
  'Digital Transformation': transformationImage,
};

export default function CaseStudyImage({ project, className }) {
  const fallbackImage = fallbackImages[project.category] || aboutImage;

  return (
    <img
      src={project.image || fallbackImage}
      alt={project.title}
      className={className}
      draggable={false}
      onError={(event) => {
        event.currentTarget.onerror = null;
        event.currentTarget.src = fallbackImage;
      }}
    />
  );
}
