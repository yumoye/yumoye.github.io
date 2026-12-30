// All page content lives here. Edit this file to update the site.

export const profile = {
  name: 'Moye Yu',
  degrees: 'M.D., M.S.',
  role: 'Ph.D. student in Biomedical Engineering, Purdue University',
  email: 'ymoye@purdue.edu',
  linkedin: 'https://www.linkedin.com/in/moye-yu-0b53642b1/',
  // Social links shown as icons in the footer; an icon appears only once its URL is filled in.
  social: {
    scholar: 'https://scholar.google.com/citations?user=c-xmRd8AAAAJ' as string | null,   // Google Scholar profile URL
    github: 'https://github.com/yumoye' as string | null,
    x: 'https://x.com/yumoye166' as string | null,         // Twitter / X profile URL
    instagram: 'https://www.instagram.com/moye.yu/' as string | null,
    youtube: 'https://www.youtube.com/@MoyeWater' as string | null,
  },
  address: 'Weldon School of Biomedical Engineering, Purdue University, West Lafayette, IN',
  bio: [
    'I build AI and cloud computing applications for radiology. At Purdue, I develop cloud-native platforms, including BioMedCloud and SPTCloud, that run deep-learning image analysis from a web browser, such as CT organ segmentation, on elastic computing that scales with each workload and keeps costs low.',
    'I practiced as a radiologist, built deep-learning systems for fundus imaging, and spent four years leading clinical information systems, including PACS and imaging reporting. That background drives my goal: AI that fits into radiology workflows and holds up in clinical deployment.',
  ],
};

export const gallery = [
  { src: 'img/head.jpg', title: 'Brain MRI', sub: 'T1-weighted', alt: 'Axial T1-weighted brain MRI at the level of the lateral ventricles' },
  { src: 'img/chest.jpg', title: 'Chest CT', sub: 'Lung window', alt: 'Axial chest CT in lung window at the level of the pulmonary hila' },
  { src: 'img/mri.jpg', title: 'Breast MRI', sub: 'Tumor segmentation', alt: 'Breast DCE-MRI slice with the tumor outlined in red' },
  { src: 'img/ct.jpg', title: 'Abdominal CT', sub: 'Spleen segmentation', alt: 'Axial contrast-enhanced abdominal CT with the spleen outlined in red' },
  { src: 'img/heart.jpg', title: 'Cardiac MRI', sub: 'Left atrium segmentation', alt: 'Sagittal cardiac MRI through the aortic arch with the left atrium outlined in red' },
  { src: 'img/fundus.jpg', title: 'Fundus photography', sub: 'Diabetic retinopathy', alt: 'Fundus photograph with hard exudates of diabetic retinopathy' },
];

// Research. The lead project is featured; the rest list as rows with an optional key result.
export const projects = [
  {
    title: 'Cloud-native platforms for biomedical image analysis', ongoing: true,
    tag: 'SPTCloud & BioMedCloud',
    where: 'Purdue University', when: '2024 – present', lead: true,
    features: [
      ['Platforms', 'SPTCloud for single-particle tracking; BioMedCloud for microscopy (SMLM), fundus photography and CT.'],
      ['Compute', 'Deep-learning algorithms containerized with Docker and run on AWS with parallel computation and elastic resource allocation.'],
      ['Interface', 'Web tools to configure experiments, submit and monitor jobs, and explore results.'],
      ['Benchmarking', 'Ongoing: benchmarking deep-learning models in the cloud on public radiology and fundus imaging datasets.'],
    ] as [string, string][],
  },
  {
    title: 'AI-assisted radiology atlas for education and clinical decision support', ongoing: true,
    status: 'Live at atlas.biomedcloud.org · manuscript in preparation',
    summary: 'A free teaching atlas for medical students and radiology trainees: real CT of the head, neck, chest, abdomen and pelvis and MRI of the lumbar spine and knee, with labeled structures, key points and a quiz. Runs in the browser, with nothing to install.',
    metric: ['1,221', 'labeled structures'],
  },
  {
    title: 'Cloud PACS integration and AI-assisted diagnosis', ongoing: true,
    where: 'Fudan University Shanghai Cancer Center', when: '2020 – 2024',
    status: 'Two manuscripts in preparation',
    summary: 'A cloud-based imaging platform that connects PACS across hospitals and adds AI-assisted diagnosis, with an OCR workflow that identifies patients on medical films and matches them to PACS records.',
  },
  {
    title: 'Residual attention network for diabetic retinopathy classification',
    where: 'Nantong University', when: '2019',
    summary: 'A residual attention network for diabetic retinopathy grading, tested on benchmark datasets.',
    metric: ['+3.2%', 'average accuracy'],
  },
  {
    title: 'DCGAN for medical image class imbalance',
    where: 'Tencent AI Lab (Healthcare)', when: '2019',
    summary: 'Synthetic fundus images from a DCGAN to offset class imbalance in a Kaggle diabetic retinopathy challenge.',
    metric: ['95.6%', 'accuracy, up from 93.4%'],
  },
  {
    title: 'Fundus image abnormality detection',
    where: 'University of Science and Technology of China', when: '2018 – 2019',
    summary: 'YOLOv3, RetinaNet and CornerNet, with a loss function tuned for fast detection of small lesions.',
  },
  {
    title: 'Deep learning on a research Eye-PACS platform',
    where: 'Nantong University with University of Southern California', when: '2018 – 2019',
    summary: 'U-Net and Mask R-CNN for retinal structures and abnormalities, integrated into fundus screening software for residents of Nanjing.',
  },
] as { title: string; tag?: string; where?: string; when?: string; status?: string; lead?: boolean; ongoing?: boolean; features?: [string, string][]; summary?: string; metric?: [string, string] }[];

// Fill in url (and code) when a demo goes live; status follows automatically.
export const demos = [
  {
    kind: 'biomedcloud', name: 'BioMedCloud', sub: 'Run biomedical image analysis from your browser on elastic cloud compute.',
    url: 'https://biomedcloud.org/',
  },
  {
    kind: 'sptcloud', name: 'SPTCloud', sub: 'Single-particle tracking with SPTnet, from simulation to inference, in the cloud.',
    url: 'https://sptcloud.org/',
  },
  {
    kind: 'atlas', name: 'AI-Assisted Radiology Atlas', sub: 'A free teaching atlas of cross-sectional anatomy on real CT and MRI, with labeled structures and a quiz.',
    url: 'https://atlas.biomedcloud.org/',
  },
  {
    kind: 'simulator', name: 'Imaging Simulator', sub: 'A training simulator for X-ray, CT and MRI scanning, with practice cases, scoring and timed exams.',
    url: 'https://scan.biomedcloud.org/',
  },
  {
    kind: 'radread', name: 'RadRead', sub: 'Reading and reporting practice for junior radiologists: read each case on your own, write the report, then decide which AI prompts to accept.',
    url: 'https://radread.biomedcloud.org/',
  },
  {
    kind: 'stepcommons', name: 'StepCommons', sub: 'A bilingual USMLE study community: share notes and files, write up exam experience and ask questions, in Chinese or English.',
    url: 'https://stepcommons.org/',
  },
];

// Papers grouped by research theme. Published items carry authors, venue and year;
// items without a venue are manuscripts in preparation.
export const pubThemes = [
  {
    theme: 'Cloud platforms for biomedical image analysis',
    items: [
      { title: 'SPTCloud: a cloud-native end-to-end platform for reproducible and scalable single particle tracking analysis', status: 'Submitted', venue2: 'Submitted to Future Generation Computer Systems' },
      { title: 'BioMedCloud: a cloud-native platform for reproducible and scalable single-molecule localization microscopy analysis', status: 'Submitted', venue2: 'Submitted to Computer Methods and Programs in Biomedicine' },
      { title: 'Cloud-based benchmarking of deep learning models on public radiology and fundus imaging datasets' },
      { title: 'Development of a cloud-based medical imaging platform for multi-hospital PACS integration and AI-assisted diagnosis' },
    ],
  },
  {
    theme: 'AI for medical imaging',
    items: [
      { title: 'Intelligent detection and applied research on diabetic retinopathy based on the residual attention network', authors: 'Yu M, Wang Y', venue: 'Int J Imaging Syst Technol. 2022;32(5):1789–1800', year: '2022' },
      { title: 'The application of deep learning framework in quantifying retinal structures on ophthalmic image in research eye-PACS', authors: 'Yu M, Zhang S, Liu BJ, Zhao S, Sang A, Dong J, Wu H', venue: 'Proc SPIE 10954, Medical Imaging 2019: Imaging Informatics', year: '2019' },
      { title: 'Development of an AI-assisted radiology atlas for medical education and clinical decision support' },
    ],
  },
  {
    theme: 'Clinical informatics',
    items: [
      { title: 'Exploration and application of ESB high availability architecture based on hospital information system', authors: 'Huang Z, Wang Y, Wang Z, Cai Y, Yu M', venue: 'Chin J Med Devices. 2022;(3):46', year: '2022' },
      { title: 'Automated patient identification and record matching from medical films using OCR: a PACS-integrated clinical informatics workflow' },
      { title: 'Polysomnographic feature extraction and machine learning-based prediction of obstructive sleep apnea risk using the NCH Sleep DataBank' },
    ],
  },
];

export const patents = [
  ['A method and system for digital pathology image classification based on hyperpixel segmentation and graph convolution', 'CN113313164A', '2021'],
  ['A reinforcement learning-based decision aiding method for tumor treatment', 'CN113270189A', '2021'],
  ['A method, system and storage medium for processing pharmaceutical data', 'CN202110616331.8', '2021'],
  ['A redundant data labeling and removal method', 'CN202110838878.2', '2021'],
  ['Speech processing method and device', 'CN113539274A', '2021'],
  ['A method and device for waking up by voice', 'CN202110662649.X', '2021'],
  ['A human flow statistical analysis system and its method', 'CN202110626564.6', '2021'],
  ['An intelligent early warning method and device for personnel behavior', 'CN113823060A', '2021'],
  ['Self-timer shared fundus photography device', 'CN108836259A', '2018'],
];

export const experience = [
  { when: 'Spring 2025', role: 'Graduate teaching assistant, BME 49500 Deep Learning', org: 'Weldon School of Biomedical Engineering, Purdue University' },
  { when: 'Jul 2020 – Aug 2024', role: 'Product lead, Information and Big Data Center', org: 'Fudan University Shanghai Cancer Center, Shanghai' },
  { when: 'May – Oct 2019', role: 'AI product manager', org: 'Tencent AI Lab, Healthcare, Shenzhen' },
  { when: 'Sep 2017 – Jul 2018', role: 'Medical system developer', org: 'Jiangsu Zhongkang Software Co., Nantong' },
  { when: 'Jul 2014 – Mar 2017', role: 'Radiologist', org: "Bozhou People's Hospital, Bozhou" },
  { when: 'Dec 2012 – Dec 2013', role: 'Clinical training in radiology', org: 'First Affiliated Hospital of USTC, Hefei' },
];

export const education = ['Ph.D., Biomedical Engineering', 'M.S., Medical Informatics', 'M.D., Radiology'];

// Ordered by emphasis: imaging AI first, then the cloud work, then clinical systems, then tools.
export const skills: [string, string[]][] = [
  ['Medical imaging AI', ['Disease classification', 'Lesion detection', 'Organ & tumor segmentation', 'Generative data augmentation', 'Disease prediction']],
  ['Cloud computing', ['AWS', 'Docker', 'Kubernetes', 'Elastic computing scaling']],
  ['Clinical informatics', ['PACS & imaging reporting', 'HIS', 'EHR', 'HL7', 'DICOM']],
  ['Programming', ['Python', 'PyTorch', 'TensorFlow', 'scikit-learn', 'OpenCV', 'SQL', 'Linux', 'Git']],
];

