---
title: "FieldLabel"
slug: "field-label"
tagline: "Collaborative web studio for non-experts to refine computer vision datasets."
summary: "Built during my M.Sc. research at CIIC (Polytechnic University of Leiria) and published at SpliTech 2024. Lets agricultural domain experts fix mislabeled object-detection boxes using marquee multi-select and a ripeness range slider."
url: "https://doi.org/10.23919/SpliTech61897.2024.10612329"
urlLabel: "SpliTech 2024 Paper (DOI)"
status: "Published research"
year: "2024"
role: "First author & engineer"
category: "Applied AI & Research"
featured: true
order: 3
stack:
  - "React + Vite"
  - "Tailwind CSS"
  - "Django + DRF"
  - "COCO Format"
  - "YOLOv8s"
  - "Computer Vision"
tags:
  - "computer-vision"
  - "research"
  - "annotation"
  - "react"
  - "django"
  - "yolo"
coverLight: "/images/projects/field-label/studio-light.png"
coverDark: "/images/projects/field-label/studio-dark.png"
coverAlt: "FieldLabel annotation studio showing greenhouse tomatoes with bounding boxes and the ripeness range slider"
secondaryLight: "/images/projects/field-label/dataset-light.png"
secondaryDark: "/images/projects/field-label/dataset-dark.png"
secondaryAlt: "FieldLabel dataset grid displaying greenhouse tomato images, review states, and live class distribution"
gallery:
  - light: "/images/projects/field-label/studio-light.png"
    dark: "/images/projects/field-label/studio-dark.png"
    alt: "Interactive annotation studio with bounding boxes and biological ripeness slider"
    caption: "Annotation studio pairing single-click or marquee multi-select with a 4-stage ripeness range slider."
    aspect: "wide"
  - light: "/images/projects/field-label/dataset-light.png"
    dark: "/images/projects/field-label/dataset-dark.png"
    alt: "Dataset overview showing image review status badges and live class distribution"
    caption: "Dataset review grid tracking Unchanged, In Progress, and Completed images alongside class counts."
    aspect: "wide"
  - light: "/images/projects/field-label/home-light.png"
    dark: "/images/projects/field-label/home-light.png"
    alt: "FieldLabel landing view summarizing the three-step collaborative workflow and SpliTech 2024 metrics"
    caption: "Landing overview presenting the collaborative workflow and YOLOv8s evaluation results."
    aspect: "wide"
  - light: "/images/me/robotics-arm.jpg"
    dark: "/images/me/robotics-arm.jpg"
    alt: "Robotic harvesting arm with Intel RealSense camera aimed at hanging tomato vines in the CIIC lab"
    caption: "Autonomous harvesting testbed at CIIC (Polytechnic University of Leiria) with an Intel RealSense camera."
    aspect: "square"
  - light: "/images/me/lab-drones.jpg"
    dark: "/images/me/lab-drones.jpg"
    alt: "Custom UAVs and computer vision tomato targets on the CIIC robotics lab workbench"
    caption: "Computer vision and UAV lab bench used during the SMART FARM 4.0 research project."
    aspect: "square"
highlights:
  - "Published and presented at SpliTech 2024: Empowering Non-Experts: A Web-Based Solution for Collaborative Image Annotation in Machine Learning Models for Computer Vision."
  - "Designed specifically for agricultural specialists who know crop ripeness stages but do not use complex ML platforms like Roboflow or V7 Labs."
  - "Supports single-click or drag-rectangle multi-selection paired with an ordinal ripeness range slider (Green, Late-Green, Early-Red, Red) and custom class creation."
  - "Validated by training YOLOv8s on a 990-image greenhouse tomato dataset (70/20/10 split), reaching Precision 0.938, Recall 0.927, F1 0.932, mAP50 0.968, and mAP50-95 0.868."
---

## The problem behind the paper

In autonomous fruit harvesting, building a reliable object-detection dataset hits an awkward split in expertise. Software engineers know how to operate annotation suites like Roboflow or V7 Labs, but often misclassify subtle agricultural ripeness stages. Agronomists and farmers can judge fruit ripeness at a glance, yet full-featured ML annotation platforms overwhelm them with bounding-box tooling and dataset configuration.

During my M.Sc. research at the **Computer Science and Communications Research Centre (CIIC)** at the Polytechnic University of Leiria, I built **FieldLabel** to bridge that gap: keep bounding-box drawing with the ML team, and hand domain experts a focused web studio built purely for reviewing and correcting class labels.

## How the workflow works

Instead of exposing dozens of annotation tools, the interface focuses on three actions:

- **Select one or many objects**: Click a single bounding box, Shift-click several, or drag a selection rectangle to grab an entire cluster of fruits at once.
- **Slide through ripeness stages**: Rather than hunting through long dropdown menus, ordinal classes map onto a color-coded range slider (`Green-Tomato`, `Late-Green-Tomato`, `Early-Red-Tomato`, `Red-Tomato`) plus single-key shortcuts (`1` to `4`).
- **Create new classes and export COCO JSON**: Experts can add missing stages directly from the dataset view, track review progress per image (`Unchanged`, `In Progress`, `Completed`), and export clean COCO annotations back into the training pipeline.

## Evaluation results (SpliTech 2024)

After domain review on a 990-image greenhouse tomato dataset (split 70% training, 20% validation, 10% testing), we trained **YOLOv8s** for 400 epochs (batch size 8). On the held-out test set, the model reached:

- **Box Precision**: `0.938`
- **Box Recall**: `0.927`
- **F1-score**: `0.932`
- **mAP50**: `0.968`
- **mAP50-95**: `0.868`

## Modernizing the codebase

For this portfolio, I audited and rebuilt the original university prototype: migrating the frontend to Vite, React, and Tailwind with exact vector coordinate transforms, undo/redo history, keyboard shortcuts, and a self-contained browser Demo Mode, while hardening the Django backend with atomic file-locked COCO writes, strict integer category validation, and exact filename lookups.
