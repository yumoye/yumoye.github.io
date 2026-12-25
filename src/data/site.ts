// All page content lives here. Edit this file to update the site.

export const profile = {
  name: 'Moye Yu',
  degrees: 'M.D., M.S.',
  role: 'Ph.D. student in Biomedical Engineering, Purdue University',
  email: 'ymoye@purdue.edu',
  linkedin: 'https://www.linkedin.com/in/moye-yu-0b53642b1/',
  address: 'Weldon School of Biomedical Engineering, Purdue University, West Lafayette, IN',
  bio: [
    'I am a licensed physician trained in radiology, now working at the intersection of clinical medicine, medical imaging and artificial intelligence. Before my Ph.D., I practiced as a radiologist, built deep-learning systems for fundus imaging, and spent four years leading clinical information systems — PACS, pharmacy, infusion and clinical-trial platforms — at Fudan University Shanghai Cancer Center.',
    'At Purdue, I develop cloud-native platforms that make deep-learning analysis of biomedical images reproducible and scalable. My goal is AI that is built with clinical workflows in mind and holds up when deployed.',
  ],
};

export const gallery = [
  { src: 'img/mg.jpg', title: 'Mammography', sub: 'Breast cancer · CMMD', alt: 'Craniocaudal digital mammogram of a left breast' },
  { src: 'img/mri.jpg', title: 'Breast MRI', sub: 'Tumor segmentation · MAMA-MIA', alt: 'Breast DCE-MRI slice with the tumor outlined in red' },
  { src: 'img/ct.jpg', title: 'Abdominal CT', sub: 'Spleen segmentation on BioMedCloud', alt: 'Axial abdominal CT slice with the spleen outlined by TotalSegmentator' },
  { src: 'img/fundus.jpg', title: 'Fundus photography', sub: 'Diabetic retinopathy grading · IDRiD', alt: 'Fundus photograph with exudates of diabetic retinopathy' },
];

export const projects = [
  {
    title: 'Cloud-native platforms for biomedical image analysis',
    tag: 'SPTCloud & BioMedCloud',
    where: 'Purdue University', when: 'Aug 2024 – present', lead: true,
    points: [
      'SPTCloud for single-particle tracking; BioMedCloud for super-resolution microscopy (SMLM), fundus photography and CT.',
      'Multiple deep-learning algorithms containerized with Docker and deployed as scalable workflows on AWS.',
      'Web interfaces for experiment configuration, job submission, monitoring and interactive visualization.',
      'Parallel computation, elastic resource allocation and standardized, reproducible workflows.',
    ],
  },
  {
    title: 'Residual attention network for diabetic retinopathy classification',
    where: 'Nantong University', when: 'Feb – Oct 2019',
    points: ['Proposed a residual attention network for diabetic retinopathy grading.', 'Average accuracy improvement of 3.2% on benchmark datasets.'],
  },
  {
    title: 'DCGAN for medical image class imbalance',
    where: 'Tencent AI Lab (Healthcare)', when: 'Feb – Jun 2019',
    points: ['Synthetic fundus images from a DCGAN to mitigate class imbalance.', 'Classification accuracy improved from 93.42% to 95.63% in a Kaggle diabetic retinopathy competition.'],
  },
  {
    title: 'Fundus image abnormality detection',
    where: 'University of Science and Technology of China', when: 'Dec 2018 – Jul 2019',
    points: ['Annotated abnormal regions; implemented YOLOv3, RetinaNet and CornerNet.', 'Optimized the loss function for fast detection of small lesions.'],
  },
  {
    title: 'Deep learning on a research Eye-PACS platform',
    where: 'Nantong University with University of Southern California', when: 'Mar 2018 – Jun 2019',
    points: ['U-Net and Mask R-CNN for detection and segmentation of retinal structures and abnormalities.', 'Qt / PyQt Eye-PACS interface for visualizing detected abnormalities; algorithms integrated into fundus screening software for residents of Nanjing.'],
  },
];

// Fill in url (and code) when a demo goes live; status follows automatically.
export const demos = [
  {
    kind: 'biomedcloud', name: 'BioMedCloud', sub: 'Elastic cloud computing for biomedical image analysis',
    url: 'https://biomedcloud.org/', code: 'https://github.com/BioMedCloud', more: { label: 'Architecture', href: '#biomedcloud-paper' },
    text: 'Runs SMLM localization, diabetic retinopathy grading and CT spleen segmentation from a browser. Each job goes to the instance type benchmarked for its algorithm and input size.',
    tags: ['AWS Batch', 'Lambda', 'FastAPI', 'React'],
  },
  {
    kind: 'sptcloud', name: 'SPTCloud', sub: 'Cloud workflows for single-particle tracking with SPTnet',
    url: null, code: null,
    text: 'Turns scientific parameters set in the browser into cloud jobs for data simulation, SPTnet training and inference, with runtime monitoring and trajectory visualization.',
    tags: ['SPTnet', 'Docker', 'Elastic compute'],
  },
  {
    kind: 'atlas', name: 'AI-Assisted Radiology Atlas', sub: 'Interactive cross-sectional anatomy for teaching',
    url: null, code: null,
    text: 'AI pre-labels anatomy on CT and MRI and a radiologist refines it. Learners scroll slices like in PACS, hover to name structures in English and Chinese, and quiz themselves.',
    tags: ['TotalSegmentator', 'MONAI Label', 'Web viewer'],
  },
];

export const publications = [
  { title: 'Intelligent detection and applied research on diabetic retinopathy based on the residual attention network', authors: 'Yu M, Wang Y', venue: 'International Journal of Imaging Systems and Technology. 2022;32(5):1789–1800.', year: '2022' },
  { title: 'The application of deep learning framework in quantifying retinal structures on ophthalmic image in research eye-PACS', authors: 'Yu M, Zhang S, Liu BJ, Zhao S, Sang A, Dong J, Wu H', venue: 'Medical Imaging 2019: Imaging Informatics for Healthcare, Research, and Applications. Proc SPIE 10954:1095402.', year: '2019' },
  { title: 'Exploration and application of ESB high availability architecture based on hospital information system', authors: 'Huang Z, Wang Y, Wang Z, Cai Y, Yu M', venue: 'Chinese Journal of Medical Devices. 2022;(3):46.', year: '2022' },
];

export const featuredManuscript = {
  title: 'BioMedCloud: An elastic, scalable, and cost-efficient cloud computing framework for biomedical image analysis.',
  demo: 'https://biomedcloud.org/', code: 'https://github.com/BioMedCloud',
};

export const manuscripts = [
  'Cloud-Based Benchmarking of Deep Learning Models on Public Radiology and Fundus Imaging Datasets.',
  'Development of an AI-Assisted Radiology Atlas for Medical Education and Clinical Decision Support.',
  'Development of a Cloud-Based Medical Imaging Platform for Multi-Hospital PACS Integration and AI-Assisted Diagnosis.',
  'Automated Patient Identification and Record Matching from Medical Films Using OCR: A PACS-Integrated Clinical Informatics Workflow.',
  'Polysomnographic Feature Extraction and Machine Learning-Based Prediction of Obstructive Sleep Apnea Risk Using the NCH Sleep DataBank.',
  'SPTCloud: a cloud-native end-to-end platform for reproducible and scalable single particle tracking analysis.',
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
  { when: 'Jul 2020 – Aug 2024', role: 'Product lead & engineer, Information and Big Data Center', org: 'Fudan University Shanghai Cancer Center, Shanghai',
    points: ['Led hospital-wide clinical systems and integrated multi-vendor platforms (GE, Philips, Siemens).', 'Project lead for pharmacy, infusion-center and Phase I–III clinical-trial (GCP) systems, and for PACS and reporting systems in ultrasound, nuclear medicine, ECG and endoscopy.', 'Hospital information system modernization and ESB high-availability architecture; compliant patient-data management for clinical research.'] },
  { when: 'May – Oct 2019', role: 'AI product developer & product manager', org: 'Tencent AI Lab, Healthcare, Shenzhen',
    points: ['Algorithm development and product iteration for the AIMIS medical imaging platform; deployed fundus screening products to primary hospitals.'] },
  { when: 'Sep 2017 – Jul 2018', role: 'Medical system developer', org: 'Jiangsu Zhongkang Software Co., Nantong',
    points: ['Chronic disease management system and a community diabetes prevention platform.'] },
  { when: 'Jul 2014 – Mar 2017', role: 'Radiologist and Chinese herbal pharmacist', org: "Bozhou People's Hospital, Bozhou",
    points: ['Image interpretation and diagnostic reporting; hands-on experience with hospital imaging workflows.'] },
  { when: 'Dec 2012 – Dec 2013', role: 'Clinical training in radiology', org: 'First Affiliated Hospital of USTC, Hefei',
    points: ['Supervised radiology rotations, image interpretation and diagnostic workflow.'] },
];

export const education = [
  ['Ph.D., Biomedical Engineering', 'Purdue University, West Lafayette, US', 'Aug 2024 – present'],
  ['M.S., Medical Informatics', 'Nantong University, Nantong, China', '2017 – 2020'],
  ['M.D., Radiology', 'Wannan Medical College, Wuhu, China', '2009 – 2014'],
];

export const certifications = [
  'Licensed Physician, China',
  'Licensed Pharmacist in Traditional Chinese Medicine, China',
  'National Computer Technology and Software Professional Qualification Certificate, China',
];

export const skills = [
  ['Medical imaging & AI', 'Classification, detection, segmentation and quantitative imaging; machine learning, computer vision, medical data analysis.'],
  ['Programming', 'Python, SQL, PyTorch, TensorFlow, Keras, scikit-learn, MXNet, OpenCV, Linux, Git, database design.'],
  ['Cloud & engineering', 'AWS, Docker, Kubernetes, cloud-native and containerized AI workflows, deployment of imaging applications.'],
  ['Clinical informatics', 'PACS, EHR/HIS, pharmacy and clinical-trial systems; translating clinical needs into technical specifications.'],
  ['Languages', 'Mandarin Chinese (native); English (professional working proficiency).'],
];

export const honors = [
  'World Internet Conference Leading Science and Technology Award — AIMIS medical imaging platform',
  'Second Prize, “Internet+” Student Innovation and Entrepreneurship Competition',
  'Graduate Academic Scholarship (three years)',
  'First-Class Undergraduate Academic Scholarship (three years); Undergraduate Academic Scholarship (five years)',
  'Third Prize, Provincial Computer Competition',
];
