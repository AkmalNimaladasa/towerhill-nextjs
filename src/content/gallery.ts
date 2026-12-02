/**
 * Gallery photographs, cropped from the institute's own Instagram posts.
 * TODO: replace with the original full-resolution files, and confirm consent for any image
 * where students' faces are visible.
 */

export type GalleryCategory = "Classrooms" | "Seminars" | "Celebrations" | "Community";

export interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
  category: GalleryCategory;
  width: number;
  height: number;
}

export const gallery: GalleryItem[] = [
  { src: "/images/seminar-class-2.webp", alt: "Ashfaque Anasdeen teaching a full classroom of O/L students at Tower Hill", caption: "Final Science Seminar, O/L 2022 batch, May 2023", category: "Seminars", width: 663, height: 661 },
  { src: "/images/seminar-class-1.webp", alt: "Students at desks facing the whiteboard during a science seminar", caption: "Final Science Seminar, May 2023", category: "Classrooms", width: 663, height: 436 },
  { src: "/images/batch22-frame.webp", alt: "Framed heart made of coloured thumbprints labelled Batch of '22, Tower Hill Edu", caption: "Batch of '22 farewell, May 2023", category: "Celebrations", width: 647, height: 889 },
  { src: "/images/seminar-slide.webp", alt: "Projected slide reading Last few weeks before Exam? by Ashfaque Anasdeen", caption: "Study methods for the final weeks", category: "Seminars", width: 663, height: 439 },
  { src: "/images/ifthar-2023-board.webp", alt: "Hand-lettered Tower Hill Institute Ifthar Programme board with lanterns", caption: "Ifthar programme, April 2023", category: "Community", width: 1362, height: 1018 },
  { src: "/images/seminar-class-3.webp", alt: "Lecturer presenting to students in the institute's arched-window classroom", caption: "Classroom at Tower Hill", category: "Classrooms", width: 663, height: 434 },
  { src: "/images/batch22-thumbprints.webp", alt: "Students pressing painted thumbprints onto a card for the batch frame", caption: "Making the Batch of '22 frame", category: "Celebrations", width: 432, height: 435 },
  { src: "/images/seminar-projector.webp", alt: "Projector showing the Tower Hill Edu logo before a seminar", caption: "Seminar set-up", category: "Classrooms", width: 628, height: 662 },
  { src: "/images/batch22-cake.webp", alt: "Yellow farewell cake for the 2022 O/L batch with the THE logo", caption: "Farewell cake, 2022 O/L batch", category: "Celebrations", width: 436, height: 662 },
  { src: "/images/batch22-table.webp", alt: "Farewell table with cake, gifts and the batch frame", caption: "Farewell preparations", category: "Celebrations", width: 436, height: 661 },
];

export const galleryCategories: GalleryCategory[] = ["Classrooms", "Seminars", "Celebrations", "Community"];
