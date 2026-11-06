// Array order controls both the list and gallery; authorRole only controls accents.
window.PUBLICATIONS = [
  {
    id: "gallant",
    authorRole: "first",
    media: {
      image: "images/gallant_teaser.png",
      video: "images/gallant_video.mp4",
      ratio: "16 / 9"
    },
    titleHref: "#",
    titleHtml: `<span class="small-caps">Gallant</span>: Voxel Grid-based Humanoid Locomotion and Local-navigation across 3D Constrained Terrains`,
    authorsHtml: `<a href="https://www.qingweiben.com/">Qingwei Ben</a>*,
      <a href="https://scholar.google.com/citations?user=OLLsgKIAAAAJ&hl=en">Botian Xu</a>*,
      <strong>Kailin Li</strong>*,
      <a href="https://trap-1.github.io/">Feiyu Jia</a>,
      <a href="https://zwt006.github.io/">Wentao Zhang</a>,
      <a href="https://scholar.google.com/citations?user=YmnK82wAAAAJ&hl=zh-CN">Jingping Wang</a>,
      <a href="https://wangjingbo1219.github.io/">Jingbo Wang</a>,
      <a href="http://dahua.site/">Dahua Lin</a>,
      <a href="https://oceanpang.github.io/">Jiangmiao Pang</a>`,
    noteHtml: `(*=equal contribution)`,
    venueHtml: `<strong><em>CVPR</em>, 2026</strong> <strong class="highlight-badge">(Highlight)</strong>`,
    linksHtml: `<a href="https://gallantloco.github.io">project page</a>
      /
      <a href="https://arxiv.org/abs/2511.14625">arxiv</a>`,
    abstractHtml: `<span class="small-caps">Gallant</span> is a voxel-grid–based perception-learning
      framework that uses LiDAR voxelization and a
      z-grouped 2D CNN to learn end-to-end humanoid locomotion policies in complex 3D constrained
      environments. By providing global 3D coverage beyond elevation maps and depth images, and training
      in a high-fidelity LiDAR simulator, a single <span class="small-caps">Gallant</span>
      policy robustly handles stairs, narrow
      passages, lateral clutter, overhead constraints, and multi-level structures with near-perfect
      success.`
  },
  {
    id: "maniptrans",
    authorRole: "first",
    media: {
      image: "images/maniptrans_teaser.png",
      video: "images/maniptrans_cut.mp4",
      ratio: "2 / 1"
    },
    titleHref: "#",
    titleHtml: `<span class="small-caps">ManipTrans</span>: Efficient Dexterous Bimanual Manipulation Transfer via Residual Learning`,
    authorsHtml: `<strong>Kailin Li</strong>,
      <a href="https://xiaoyao-li.github.io/">Puhao Li</a>,
      <a href="https://tengyu.ai/">Tengyu Liu</a>,
      <a href="https://yuyangli.com/">Yuyang Li</a>,
      <a href="https://siyuanhuang.com/">Siyuan Huang</a>`,
    venueHtml: `<strong><em>CVPR</em>, 2025</strong>`,
    linksHtml: `<a href="https://maniptrans.github.io/">project page</a>
      /
      <a href="https://arxiv.org/abs/2503.21860">arxiv</a>
      /
      <a href="https://github.com/ManipTrans/ManipTrans">Github</a>
      /
      <a href="https://mp.weixin.qq.com/s/U1mqo5TTQ19qc_C8VzBC9A">Overview(中文)</a>
      /
      <a href="https://event.baai.ac.cn/activities/930">Talk(中文)</a>`,
    abstractHtml: `Our objective is to develop a policy that enables dexterous robotic hands to replicate human hands
      accurately–object interaction trajectories in simulation while satisfying the tasks' semantic
      manipulation constraints. The key innovation of <span class="small-caps">ManipTrans</span> is to frame this transfer as a
      two-stage
      process: first, a pre-training trajectory imitation stage focusing solely on hand motion, and
      second, a specific action fine-tuning stage that addresses interaction constraints. By leveraging
      <span class="small-caps">ManipTrans</span>, we transfer multiple hand–object
      datasets to robotic hands, creating <span class="small-caps">DexManipNet</span>—a
      large-scale dataset featuring previously unexplored tasks such as pen capping and bottle unscrewing,
      that facilitate further policy training for dexterous hands and enabling real-world deployments.`
  },
  {
    id: "semgrasp",
    authorRole: "first",
    media: {
      image: "images/semgrasp_teaser.png",
      ratio: "4 / 3"
    },
    titleHref: "#",
    titleHtml: `<span class="small-caps">SemGrasp</span>: Semantic Grasp Generation via Language Aligned Discretization`,
    authorsHtml: `<strong>Kailin Li</strong>,
      <a href="https://scholar.google.com/citations?hl=en&user=GStTsxAAAAAJ">Jingbo Wang</a>,
      <a href="https://lixiny.github.io">Lixin Yang</a>,
      <a href="https://www.mvig.org">Cewu Lu</a>,
      <a href="http://daibo.info">Bo Dai</a>`,
    venueHtml: `<strong><em>ECCV</em>, 2024</strong> <strong class="award">(Oral Presentation)</strong>`,
    linksHtml: `<a href="https://kailinli.github.io/SemGrasp/">project page</a>
      /
      <a href="https://arxiv.org/abs/2404.03590">arxiv</a>
      /
      <a href="https://huggingface.co/datasets/LiKailin/CapGrasp">dataset</a>`,
    abstractHtml: `Generating human grasps involves both object geometry and semantic cues. This paper introduces
      <span class="small-caps">SemGrasp</span>, a method that infuses semantic information
      into grasp generation, aligning with language
      instructions. Leveraging a unified semantic framework and a Multimodal Large Language Model (MLLM),
      <span class="small-caps">SemGrasp</span> is supported by <span
      class="small-caps">CapGrasp</span>, a dataset
      featuring detailed captions and diverse grasps.
      Experiments demonstrate <span class="small-caps">SemGrasp</span>'s ability to produce
      grasps consistent with linguistic intentions,
      surpassing shape-only approaches.`
  },
  {
    id: "favor",
    authorRole: "first",
    media: {
      image: "images/favor_start.png",
      video: "images/FAVOR_dataset_cut.mp4",
      ratio: "4 / 3"
    },
    titleHref: "#",
    titleHtml: `<span class="small-caps">Favor</span>: Full-Body AR-Driven Virtual Object Rearrangement Guided by Instruction Text`,
    authorsHtml: `<strong>Kailin Li</strong>,
      <a href="">Lixin Yang</a>,
      <a href="">Zenan Lin</a>,
      <a href="">Jian Xu</a>,
      <a href="">Xinyu Zhan</a>,
      <a href="">Yifei Zhao</a>,
      <a href="">Pengxiang Zhu</a>,
      <a href="">Wenxiong Kang</a>,
      <a href="">Kejian Wu</a>,
      <a href="https://www.mvig.org">Cewu Lu</a>`,
    venueHtml: `<strong><em>AAAI</em>, 2024</strong>`,
    linksHtml: `<a href="https://kailinli.github.io/FAVOR/">project page</a>`,
    abstractHtml: `Rearranging objects is key in human-environment interaction, and creating natural sequences of such
      motions is crucial in AR/VR and CG. Our work presents <span
      class="small-caps">Favor</span>, a unique dataset that captures
      full-body virtual object rearrangement motions through motion capture and AR glasses. We also
      introduce a new pipeline, <span class="small-caps">Favorite</span>, for generating
      lifelike digital human rearrangement motions
      driven by commands. Our experiments show that <span class="small-caps">Favor</span>
      and <span class="small-caps">Favorite</span> produce high-fidelity motion
      sequences.`
  },
  {
    id: "chord",
    authorRole: "first",
    media: {
      image: "images/chord_before.png",
      video: "images/chord_teaser.mp4",
      ratio: "16 / 9"
    },
    titleHref: "#",
    titleHtml: `<span class="small-caps">Chord</span>: Category-level in-Hand Object Reconstruction via Shape Deformation`,
    authorsHtml: `<strong>Kailin Li</strong>,
      <a href="">Lixin Yang</a>,
      <a href="">Haoyu Zhen</a>
      <a href="">Zenan Lin</a>,
      <a href="">Xinyu Zhan</a>,
      <a href="">Licheng Zhong</a>,
      <a href="">Jian Xu</a>,
      <a href="">Kejian Wu</a>,
      <a href="https://www.mvig.org">Cewu Lu</a>`,
    venueHtml: `<strong><em>ICCV</em>, 2023</strong>`,
    linksHtml: `<a href="https://kailinli.github.io/CHORD/">project page</a>
      /
      <a href="https://arxiv.org/abs/2308.10574">arxiv</a>
      /
      <a href="https://huggingface.co/datasets/LiKailin/COMIC">dataset</a>
      /
      <a href="https://github.com/anyeZHY/PyBlend">PyBlend</a>`,
    abstractHtml: `We proposed a new method <span class="small-caps">Chord</span> which exploits the
      categorical shape prior for reconstructing the
      shape of intra-class objects. In addition, we constructed a new dataset, COMIC, of category-level
      hand-object interaction. <span class="small-caps">Comic</span> encompasses a diverse
      collection of object instances, materials, hand
      interactions, and viewing directions, as illustrated.`
  },
  {
    id: "oakink",
    authorRole: "first",
    media: {
      image: "images/oakink_before.png",
      hoverImage: "images/oakink_after.png",
      ratio: "16 / 9"
    },
    titleHref: "#",
    titleHtml: `OakInk: A Large-scale Knowledge Repository for Understanding Hand-Object Interaction`,
    authorsHtml: `<a href="https://lixiny.github.io">Lixin Yang</a>*,
      <strong>Kailin Li</strong>*,
      <a href="#">Xinyu Zhan</a>*,
      <a href="#">Fei Wu</a>,
      <a href="https://anran-xu.github.io">Anran Xu</a>,
      <a href="https://liuliu66.github.io">Liu Liu</a>,
      <a href="https://www.mvig.org">Cewu Lu</a>`,
    noteHtml: `(*=equal contribution)`,
    venueHtml: `<strong><em>CVPR</em>, 2022</strong>`,
    linksHtml: `<a href="https://github.com/lixiny/OakInk">project</a>
      /
      <a href="https://arxiv.org/abs/2203.15709">arxiv</a>
      /
      <a href="https://github.com/lixiny/OakInk">code</a>
      /
      <a href="https://github.com/lixiny/OakInk">dataset</a>`,
    abstractHtml: `Learning how humans manipulate objects requires machines to acquire knowledge from two perspectives:
      one for understanding object affordances and the other for learning human interactions based on
      affordances. In this work, we propose a multi-modal and rich-annotated knowledge repository,
      <strong>OakInk</strong>,
      for the visual and cognitive understanding of hand-object interactions. Check our website for more
      details!`
  },
  {
    id: "artiboost",
    authorRole: "first",
    media: {
      image: "images/artiboost_before.png",
      hoverImage: "images/artiboost_after.jpg",
      ratio: "16 / 9"
    },
    titleHref: "#",
    titleHtml: `ArtiBoost: Boosting Articulated 3D Hand-Object Pose Estimation via Online Exploration and Synthesis`,
    authorsHtml: `<a href="https://lixiny.github.io">Lixin Yang</a>*,
      <strong>Kailin Li</strong>*,
      <a href="#">Xinyu Zhan</a>,
      <a href="https://lyuj1998.github.io">Jun Lv</a>,
      <a href="https://wenqiangx.github.io/robotflowproject/">Wenqiang Xu</a>,
      <a href="https://jeffli.site">Jiefeng Li</a>,
      <a href="https://www.mvig.org">Cewu Lu</a>`,
    noteHtml: `(*=equal contribution)`,
    venueHtml: `<strong><em>CVPR</em>, 2022</strong> <strong class="award">(Oral Presentation)</strong>`,
    linksHtml: `<a href="#">project</a>
      /
      <a href="https://arxiv.org/abs/2109.05488">arxiv</a>
      /
      <a href="https://github.com/MVIG-SJTU/ArtiBoost">code</a>`,
    abstractHtml: `We propose a lightweight online data enrichment method that boosts articulated hand-object pose
      estimation
      from the data perspective.
      During training, ArtiBoost alternatively performs data exploration and synthesis.
      Even with a simple baseline, our method can boost it to outperform the previous SOTA on several
      hand-object benchmarks.`
  },
  {
    id: "dart",
    authorRole: "first",
    media: {
      image: "images/DART.png",
      ratio: "4 / 3"
    },
    titleHref: "#",
    titleHtml: `DART: Articulated Hand Model with Diverse Accessories and Rich Textures`,
    authorsHtml: `<a>Daiheng Gao</a>*,
      <a href="https://xiuyuliang.cn">Yuliang Xiu</a>*,
      <strong>Kailin Li</strong>*,
      <a href="https://lixiny.github.io">Lixin Yang</a>*,
      <br>
      <a>Feng Wang</a>, <a>Peng Zhang</a>, <a>Bang Zhang</a>,
      <a href="https://www.mvig.org">Cewu Lu</a>,
      <a href="https://www.cs.sfu.ca/~pingtan/">Ping Tan</a>`,
    noteHtml: `(*=equal contribution)`,
    venueHtml: `<strong><em>NeurIPS</em>, 2022</strong> <em> - Datasets and Benchmarks Track</em>`,
    linksHtml: `<a href="https://dart20220.github.io">project (dataset)</a>
      /
      <a href="https://openreview.net/forum?id=FPgCB_Z_0O">paper</a>
      /
      <a href="#">arxiv</a>
      /
      <a href="https://github.com/DART2022/DARTset">code</a>
      /
      <a href="https://www.youtube.com/watch?v=VvlUYe-9b7U&feature=youtu.be">video</a>`,
    abstractHtml: `In this paper, we extend MANO with more Diverse Accessories and Rich Textures, namely DART.
      DART is comprised of 325 exquisite hand-crafted texture maps which vary in appearance and cover
      different kinds of blemishes, make-ups, and accessories.
      We also generate large-scale (800K), diverse, and high-fidelity hand images, paired with
      perfect-aligned 3D labels, called DARTset.`
  },
  {
    id: "internw0-delta",
    authorRole: "other",
    media: {
      image: "images/internw0-delta_teaser.webp",
      video: "images/internw0-delta.mp4",
      ratio: "1400 / 700"
    },
    titleHref: "https://internrobotics.github.io/InternW0-Delta/",
    titleHtml: `<span class="small-caps">InternW0-Δ</span>: A World Action Model Bridging Predictive Dynamics and Actions with 20K+ Hours of Open Data`,
    authorsHtml: `<a>Xingyu Miao</a>*, <a>Zizun Li</a>*, <a>Baole Fang</a>*,
      <a>Kaiwen Song</a>*, <a>Tenghui Wang</a>*, <a>Hanxue Zhang</a>,
      <a>Yating Wang</a>, <a>Xudong Li</a>*, <a>Yuping He</a>, <a>Xueyuan Wei</a>,
      <a>Chao Gao</a>, <a>Xijie Yang</a>*, <a>Yingxiang Xu</a>, <a>Kerui Ren</a>,
      <a>Wenqi Guo</a>, <a>Jianjun Zhou</a>, <a>Xinzhe Wang</a>, <a>Weiguang Zhao</a>,
      <a>Ni Yang</a>, <a>Zetao Cai</a>, <a>Yufei Xue</a>, <a>Hengjie Li</a>,
      <a>Zeyu He</a>, <a>Yuanzhen Zhou</a>, <a>Rong Fu</a>, <a>Jianyang Zhang</a>,
      <a>Siwei Cui</a>, <a>Fuxian Huang</a>, <a>Yunsong Zhou</a>, <a>Xing Gao</a>,
      <a>Yifei Yao</a>, <a>Qiaojun Yu</a>, <strong>Kailin Li</strong>,
      <a>Ming Zhou</a>, <a>Mu Huang</a>, <a>Xinyue Li</a>, <a>Wenze Cui</a>,
      <a>Bingqi Jiang</a>, <a>Xueyue Zhu</a>, <a>Junting Dong</a>†, <a>Haoyu Guo</a>†,
      <a>Tao Lu</a>†, <a>Mulin Yu</a>†, <a>Bowen Zhou</a>, <a>Bin Zhao</a>,
      <a>Tianfan Xue</a>, <a href="https://wnzhang.net/">Weinan Zhang</a>†,
      <a>Chunhua Shen</a>†`,
    noteHtml: `(*=equal contribution, †=corresponding author)`,
    venueHtml: `<strong><em>arXiv</em>, 2026</strong>`,
    linksHtml: `<a href="https://internrobotics.github.io/InternW0-Delta/">project page</a>
      /
      <a href="https://arxiv.org/abs/2609.31394">arxiv</a>
      /
      <a href="https://github.com/InternRobotics/InternW0-Delta">code</a>
      /
      <a href="https://huggingface.co/collections/InternRobotics/internw0">models</a>
      /
      <a href="https://internrobotics.github.io/InternW0-Delta/assets/videos/web/main-20260927/main-demo.mp4">video</a>`,
    abstractHtml: `<span class="small-caps">InternW0-Δ</span> brings predictive dynamics into robot
      action generation without rolling out future video at inference. Coupled video and action experts
      learn from over 23,000 hours of robot, handheld-interface, and egocentric data, while future-state
      and 4D tracking supervision encode motion and interaction geometry. Cached visual context enables
      efficient action generation, with real-world evaluations spanning gripper and dexterous-hand
      manipulation.`
  },
  {
    id: "internw0",
    authorRole: "other",
    media: {
      image: "images/internw0_teaser.webp",
      video: "images/internw0.mp4",
      ratio: "1400 / 669"
    },
    titleHref: "https://internrobotics.github.io/internw0/",
    titleHtml: `<span class="small-caps">InternW0</span>: A Foundational Physical World Model for Efficient Real-World Interactions`,
    authorsHtml: `<a>Jisong Cai</a>, <a>Yao Mu</a>, <a>Ganlin Yang</a>, <a>Zhe Cao</a>,
      <a>Zhangzheng Tu</a>, <a>Xing Gao</a>, <strong>Kailin Li</strong>,
      <a>Xinyu Zhan</a>, <a href="https://lixiny.github.io/">Lixin Yang</a>,
      <a>Yangkun Zhu</a>, <a>Haoxiang Ma</a>, <a>Ming Zhou</a>, <a>Qiaojun Yu</a>,
      <a>Yufei Xue</a>, <a>Liqun He</a>, <a>Yifei Yao</a>, <a>Yifan Zhu</a>,
      <a>Long Ling</a>, <a>Bingqi Jiang</a>, <a>Haoyu Guo</a>, <a>Xueyue Zhu</a>,
      <a>Bowen Zhou</a>, <a>Bin Zhao</a>, <a>Tianfan Xue</a>, <a>Chunhua Shen</a>,
      <a href="https://wnzhang.net/">Weinan Zhang</a>`,
    venueHtml: `<strong><em>arXiv</em>, 2026</strong>`,
    linksHtml: `<a href="https://internrobotics.github.io/internw0/">project page</a>
      /
      <a href="https://arxiv.org/abs/2609.27656">arxiv</a>
      /
      <a href="https://github.com/InternRobotics/InternW0">code</a>
      /
      <a href="https://internrobotics.github.io/internw0/videos/intro.mp4?v=20260924">video</a>`,
    abstractHtml: `<span class="small-caps">InternW0</span> couples video prediction with action
      generation for closed-loop robot manipulation. An asynchronous architecture updates cached world
      representations from fresh observations, enabling fast control without regenerating video at
      every step. Pretrained on 7,200 hours of robot, simulation, and egocentric data, it incorporates
      force and tactile feedback during downstream training and demonstrates long-horizon laboratory
      workflows and contact-rich dexterous pipetting.`
  },
  {
    id: "skel-wam",
    authorRole: "other",
    media: {
      image: "images/skel-wam_teaser.webp",
      video: "images/skel-wam.mp4",
      ratio: "1400 / 465"
    },
    titleHref: "https://healorcai.github.io/Skel-WAM/",
    titleHtml: `<span class="small-caps">Skel-WAM</span>: A Hand-Skeleton-Conditioned World Action Model for Human-to-Robot Manipulation Transfer`,
    authorsHtml: `<a href="https://healorcai.github.io/">Zetao Cai</a>,
      <a href="https://li-yaping.github.io/">Yaping Li</a>,
      <a href="https://22364yiqun.github.io/">Yiqun Wang</a>, <a>Xinyu Zhan</a>,
      <a>Yuyin Yang</a>, <a href="https://mahaoxiang822.github.io/">Haoxiang Ma</a>,
      <strong>Kailin Li</strong>, <a href="https://inspirelt.github.io/">Tao Lu</a>,
      <a href="https://oceanpang.github.io/">Jiangmiao Pang</a>,
      <a href="https://eveneveno.github.io/lnxu/">Linning Xu</a>†,
      <a href="https://dahua.site/">Dahua Lin</a>†`,
    noteHtml: `(†=corresponding author)`,
    venueHtml: `<strong><em>arXiv</em>, 2026</strong>`,
    linksHtml: `<a href="https://healorcai.github.io/Skel-WAM/">project page</a>
      /
      <a href="https://arxiv.org/abs/2609.21514">arxiv</a>
      /
      <a href="https://github.com/HealorCai/Skel-WAM">code</a>
      /
      <a href="https://www.youtube.com/watch?v=svhF2z4pJsM">video</a>`,
    abstractHtml: `<span class="small-caps">Skel-WAM</span> uses a shared hand-skeleton representation
      to transfer manipulation skills from human demonstrations to robots. Coupled video and keypoint
      experts learn interaction dynamics from human and robot data, while an action expert translates
      these representations into robot commands. Human demonstrations without robot action labels
      improve bimanual manipulation and transfer to task variations absent from robot training data.`
  },
  {
    id: "adapt",
    authorRole: "other",
    media: {
      image: "images/adapt_teaser.webp",
      video: "images/adapt.mp4",
      ratio: "1400 / 883"
    },
    titleHref: "https://humanoidtennis.github.io/AdaPT/",
    titleHtml: `<span class="small-caps">AdaPT</span>: Towards Professional Tennis Styles for Humanoid Robots with Adaptive Motion Planning and Tracking`,
    authorsHtml: `<a href="https://taohuang13.github.io/">Tao Huang</a>*‡,
      <a>Ruofei Liu</a>*, <a>Xuchen Tang</a>, <a>Xinyin Zhang</a>,
      <a href="https://renjunli99.github.io/">Junli Ren</a>,
      <a href="https://why618188.github.io/">Huayi Wang</a>,
      <a href="https://trap-1.github.io/">Feiyu Jia</a>, <a>Yukai Qi</a>,
      <a href="https://yinkangning0124.github.io/">Kangning Yin</a>,
      <a href="https://zengweishuai.github.io/">Weishuai Zeng</a>,
      <a href="https://lipeng-chen.github.io/">Lipeng Chen</a>, <a>Xi Li</a>, <a>Ting Wu</a>,
      <strong>Kailin Li</strong>, <a>Ruoli Dai</a>,
      <a href="https://wangjingbo1219.github.io/">Jingbo Wang</a>†,
      <a href="https://leihan.org/">Lei Han</a>†‡,
      <a href="https://oceanpang.github.io/">Jiangmiao Pang</a>†`,
    noteHtml: `(*=equal contribution, †=equal advising, ‡=project lead)`,
    venueHtml: `<strong><em>CoRL</em>, 2026</strong>`,
    linksHtml: `<a href="https://humanoidtennis.github.io/AdaPT/">project page</a>
      /
      <a href="https://arxiv.org/abs/2608.20087">arxiv</a>
      /
      <a href="https://github.com/noitom-robotics/AdaPT">code</a>
      /
      <a href="https://www.youtube.com/watch?v=mEF-YTn-ksU">video</a>`,
    abstractHtml: `<span class="small-caps">AdaPT</span> learns professional humanoid tennis styles from
      motion references recovered from broadcast video and motion capture while preserving the timing and
      robustness required for real-world rallies and serves. It separates high-level stylistic motion
      planning from low-level tracking, then adapts execution speed at both levels to reduce compounding
      errors. The framework reproduces player-specific skills on Unitree G1 and the full-size Dobot Atom,
      including camera-based serving without motion capture.`
  },
  {
    id: "internvla-a15",
    authorRole: "other",
    media: {
      image: "images/internvla_a15_teaser.png",
      video: "images/internvla_a15.mp4",
      ratio: "2320 / 1493"
    },
    titleHref: "https://internrobotics.github.io/internvla-a15.github.io/",
    titleHtml: `<span class="small-caps">InternVLA-A1.5</span>: Unifying Understanding, Latent Foresight, and Action for Compositional Generalization`,
    authorsHtml: `<a>Haoxiang Ma</a>*, <a>Junhao Cai</a>*, <a>Xiaoxu Xu</a>*, <a>Hao Li</a>*,
      <a>Yuyin Yang</a>*, <a>Yang Tian</a>*, <a>Jiafei Cao</a>*,
      <br>
      <a>Hongrui Zhu</a>, <a>Zherui Qiu</a>, <a>Zhaxizhuoma</a>, <a>Yuqiang Yang</a>,
      <a>Jiaqi Peng</a>, <a>Xueyuan Wei</a>, <a>Yangkun Zhu</a>, <a>Jiahao Jiang</a>,
      <a>Xing Gao</a>, <a>Hanqing Wang</a>, <a>Feng Yuan</a>, <strong>Kailin Li</strong>,
      <a>Xueyue Zhu</a>, <a href="https://tai-wang.github.io/">Tai Wang</a>, <a>Yan Ding</a>,
      <a href="https://oceanpang.github.io/">Jiangmiao Pang</a>, <a>Jia Zeng</a>,
      <a>Jingjing Zhang</a>, <a>Bowen Zhou</a>, <a>Yao Mu</a>, <a>Chunhua Shen</a>,
      <a href="https://wnzhang.net/">Weinan Zhang</a>†`,
    venueHtml: `<strong><em>arXiv</em>, 2026</strong>`,
    linksHtml: `<a href="https://internrobotics.github.io/internvla-a15.github.io/">project page</a>
      /
      <a href="https://arxiv.org/abs/2607.04988">arxiv</a>
      /
      <a href="https://github.com/InternRobotics/InternVLA-A-series">code</a>
      /
      <a href="https://huggingface.co/collections/InternRobotics/internvla-a15">models</a>
      /
      <a href="https://internrobotics.github.io/internvla-a15.github.io/videos/intro.mp4">video</a>`,
    abstractHtml: `<span class="small-caps">InternVLA-A1.5</span> unifies vision-language understanding,
      latent foresight, and continuous action generation in a single manipulation policy. A lightweight
      action expert preserves the pretrained VLM's semantic capability, while foresight tokens learn
      task-relevant dynamics from a frozen video generation model that is removed at inference. Trained
      on 1.2M robot episodes and 3M multimodal samples, the model achieves strong compositional
      generalization and long-horizon manipulation across six simulation benchmarks and real-world tasks.`
  },
  {
    id: "scalebfm",
    authorRole: "other",
    media: {
      image: "images/scalebfm_teaser.png",
      video: "images/scalebfm.mp4",
      ratio: "1013 / 515"
    },
    titleHref: "https://scalebfm.github.io/",
    titleHtml: `Scaling Behavior Foundation Model for Humanoid Robots`,
    authorsHtml: `<a href="https://zengweishuai.github.io/">Weishuai Zeng</a>*,
      <a href="https://yinkangning0124.github.io/">Kangning Yin</a>*,
      <a href="https://njay12.github.io/">Xiaojie Niu</a>*,
      <a href="https://shunlinlu.github.io/">Shunlin Lu</a>, <a>Weixiang Zhong</a>,
      <a href="https://jiahe-chen.cn/">Jiahe Chen</a>, <a href="https://trap-1.github.io/">Feiyu Jia</a>,
      <a href="https://xiao-chen.tech/">Xiao Chen</a>, <a>Zirui Wang</a>, <a>Furui Xu</a>,
      <a href="https://www.mingzak.com/">Ming Zhou</a>, <strong>Kailin Li</strong>,
      <a href="https://wnzhang.net/">Weinan Zhang</a>, <a href="https://hughw19.github.io/">He Wang</a>,
      <a href="https://ericyi.github.io/">Li Yi</a>, <a href="https://dahua.site/">Dahua Lin</a>,
      <a href="https://oceanpang.github.io/">Jiangmiao Pang</a>,
      <a href="https://wangjingbo1219.github.io/">Jingbo Wang</a>`,
    venueHtml: `<strong><em>arXiv</em>, 2026</strong>`,
    linksHtml: `<a href="https://scalebfm.github.io/">project page</a>
      /
      <a href="https://arxiv.org/abs/2607.15163">arxiv</a>
      /
      <a href="https://github.com/zengweishuai/ScaleBFM">code</a>
      /
      <a href="https://scalebfm.github.io/assets/videos/webpage_teaser_4k_optimized.mp4">video</a>`,
    abstractHtml: `<span class="small-caps">ScaleBFM</span> develops a scaling recipe for general-purpose
      humanoid control across the learning objective, behavioral data, and model architecture. It combines
      global-frame whole-body motion tracking, balanced scaling of on-policy rollouts and a 102M-frame
      motion corpus, and a Humanoid Transformer that learns structured behavior representations. The
      resulting foundation controller improves fidelity and generalization across locomotion, dexterous
      manipulation, and whole-body loco-manipulation in simulation and on Unitree G1.`
  },
  {
    id: "reactivebfm",
    authorRole: "other",
    media: {
      image: "images/reactivebfm_teaser.png",
      video: "images/reactivebfm.mp4",
      ratio: "639 / 303"
    },
    titleHref: "https://xiao-chen.tech/reactivebfm/",
    titleHtml: `<span class="small-caps">ReactiveBFM</span>: Reactive Closed-Loop Motion Planning Towards Universal Humanoid Whole-Body Control`,
    authorsHtml: `<a href="https://xiao-chen.tech/">Xiao Chen</a>*,
      <a href="https://zengweishuai.github.io/">Weishuai Zeng</a>*,
      <a href="https://njay12.github.io/">Xiaojie Niu</a>*, <a>Zirui Wang</a>*, <a>Jianan Li</a>*,
      <a href="https://why618188.github.io/">Huayi Wang</a>, <a>Furui Xu</a>,
      <a href="https://jiahe-chen.cn/">Jiahe Chen</a>, <a>Weixiang Zhong</a>,
      <a href="https://dinglihe.github.io/">Lihe Ding</a>, <strong>Kailin Li</strong>,
      <a href="https://oceanpang.github.io/">Jiangmiao Pang</a>,
      <a href="https://tai-wang.github.io/">Tai Wang</a>,
      <a href="http://tianfan.info/">Tianfan Xue</a>†,
      <a href="https://wangjingbo1219.github.io/">Jingbo Wang</a>†`,
    venueHtml: `<strong><em>CoRL</em>, 2026</strong>`,
    linksHtml: `<a href="https://xiao-chen.tech/reactivebfm/">project page</a>
      /
      <a href="https://arxiv.org/abs/2606.30362">arxiv</a>
      /
      <a href="https://github.com/zjwzcx/ReactiveBFM">code</a>
      /
      <a href="https://xiao-chen.tech/reactivebfm/videos/highlight.mp4">video</a>`,
    abstractHtml: `<span class="small-caps">ReactiveBFM</span> turns a humanoid behavior foundation model
      into a real-time closed-loop planning-control system. Scheduled prefix sampling trains the motion
      planner to recover from imperfect tracked states, while asynchronous replanning and trajectory
      chunking reconcile generative planning with 50 Hz control. On Unitree G1, the system supports
      streaming text control, disturbance recovery, and zero-shot moving-target reaching, achieving 93.1%
      success under severe sim-to-sim perturbations.`
  },
  {
    id: "telecatch",
    authorRole: "other",
    media: {
      image: "images/telecatch.png",
      ratio: "16 / 9"
    },
    titleHref: "https://arxiv.org/abs/2603.28427",
    titleHtml: `Tele-Catch: Adaptive Teleoperation for Dexterous Dynamic 3D Object Catching`,
    authorsHtml: `<a>Weiguang Zhao</a>,
      <a>Junting Dong</a>,
      <a>Rui Zhang</a>,
      <strong>Kailin Li</strong>,
      <a>Qin Zhao</a>,
      <a>Kaizhu Huang</a>`,
    venueHtml: `<strong><em>arXiv</em>, 2026</strong>`,
    linksHtml: `<a href="https://arxiv.org/abs/2603.28427">arxiv</a>`,
    abstractHtml: `<span class="small-caps">Tele-Catch</span> studies dexterous teleoperation for dynamic
      object catching, where objects move before contact and pure human teleoperation is often limited by
      timing, pose, and force errors. The framework combines glove-based human commands with autonomous
      diffusion-policy control through a dynamics-aware integration mechanism, and uses unsupervised
      point-cloud representations for geometry-aware decisions. It improves catching accuracy and
      robustness across dexterous hand embodiments and unseen object categories.`
  },
  {
    id: "cpf-tpami",
    authorRole: "other",
    media: {
      image: "images/cpf-tpami_teaser.webp",
      video: "images/cpf-tpami.mp4",
      ratio: "1306 / 610"
    },
    titleHref: "https://doi.org/10.1109/TPAMI.2024.3372102",
    titleHtml: `Learning a Contact Potential Field for Modeling the Hand-Object Interaction`,
    authorsHtml: `<a href="https://lixiny.github.io/">Lixin Yang</a>, <a>Xinyu Zhan</a>,
      <strong>Kailin Li</strong>, <a href="https://wenqiangx.github.io/robotflowproject/">Wenqiang Xu</a>,
      <a>Junming Zhang</a>, <a href="https://jeffli.site/">Jiefeng Li</a>,
      <a href="https://www.mvig.org/">Cewu Lu</a>†`,
    noteHtml: `(†=corresponding author)`,
    venueHtml: `<strong><em>TPAMI</em>, 2024</strong>`,
    linksHtml: `<a href="https://doi.org/10.1109/TPAMI.2024.3372102">paper</a>
      /
      <a href="https://github.com/lixiny/CPF">code</a>
      /
      <a href="images/cpf-tpami.mp4">demo</a>`,
    abstractHtml: `This journal extension of <span class="small-caps">CPF</span> models hand-object
      contact as a spring-mass potential field, combining attraction, repulsion, and geometric
      constraints. Energy minimization encourages stable contact while reducing interpenetration.
      The formulation supports both hand-object pose estimation and grasp generation, producing
      physically plausible interactions even when training annotations contain contact errors.`
  },
  {
    id: "oakink2",
    authorRole: "other",
    media: {
      image: "images/oakink2_begin.png",
      hoverImage: "images/oakink2_after.png",
      ratio: "16 / 9"
    },
    titleHref: "#",
    titleHtml: `OAKINK2: A Dataset of Bimanual Hands-Object Manipulation in Complex Task Completion`,
    authorsHtml: `<a href="">Xinyu Zhan</a>*,
      <a href="">Lixin Yang</a>*,
      <a href="">Yifei Zhao</a>,
      <a href="">Kangrui Mao</a>,
      <a href="">Hanlin Xu</a>,
      <a href="">Zenan Lin</a>,
      <strong>Kailin Li</strong>,
      <a href="https://www.mvig.org">Cewu Lu</a>`,
    venueHtml: `<strong><em>CVPR</em>, 2024</strong>`,
    linksHtml: `<a href="https://oakink.net/v2/">project page</a>
      /
      <a href="https://arxiv.org/abs/2403.19417">arxiv</a>`,
    abstractHtml: `OAKINK2 is a rich dataset focusing on bimanual object manipulation tasks involved in complex daily
      activities. It introduces a unique three-tiered abstraction structure—Affordance, Primitive Task,
      and Complex Task—to systematically organize task representations. By emphasizing an object-centric
      approach, the dataset captures multi-view imagery and precise annotations of human and object poses,
      aiding in applications like interaction reconstruction and motion synthesis. Furthermore, we propose
      a Complex Task Completion framework that utilizes Large Language Models to break down complex
      activities into Primitive Tasks and a Motion Fulfillment Model to generate corresponding bimanual
      motions.`
  },
  {
    id: "color-neus",
    authorRole: "other",
    media: {
      image: "images/Color_NeuS_ghostbear.jpg",
      video: "images/Color_NeuS_ghostbear.mp4",
      ratio: "16 / 9"
    },
    titleHref: "#",
    titleHtml: `Color-NeuS: Reconstructing Neural Implicit Surfaces with Color`,
    authorsHtml: `<a>Licheng Zhong</a>*,
      <a href="">Lixin Yang</a>*,
      <strong>Kailin Li</strong>,
      <a href="">Haoyu Zhen</a>
      <a href="">Mei Han</a>,
      <a href="https://www.mvig.org">Cewu Lu</a>,`,
    venueHtml: `<strong><em>3DV</em>, 2024</strong>`,
    linksHtml: `<a href="https://colmar-zlicheng.github.io/color_neus/">project page</a>
      /
      <a href="https://arxiv.org/abs/2308.06962">arxiv</a>
      /
      <a href="https://github.com/Colmar-zlicheng/Color-NeuS">code</a>
      /
      <a href="https://drive.google.com/drive/folders/1C6vcRiy_MFMtsaR8AydRAPrLIkok-tJm">data</a>`,
    abstractHtml: `Color-NeuS focuses on mesh reconstruction with color. We remove view-dependent color while using a
      relighting network to maintain volume rendering performance. Mesh is extracted from the SDF network,
      and vertex color is derived from the global color network. We conceived a in hand object scanning
      task and gathered several videos for it to evaluate Color-NeuS.`
  },
  {
    id: "cpf",
    authorRole: "other",
    media: {
      image: "images/cpf_before.jpg",
      hoverImage: "images/cpf_after.png",
      ratio: "16 / 9"
    },
    titleHref: "https://lixiny.github.io/CPF",
    titleHtml: `CPF: Learning a Contact Potential Field to Model the Hand-Object Interaction`,
    authorsHtml: `<a href="https://lixiny.github.io">Lixin Yang</a>,
      <a href="#">Xinyu Zhan</a>,
      <strong>Kailin Li</strong>,
      <a href="https://wenqiangx.github.io/robotflowproject/">Wenqiang Xu</a>,
      <a href="https://jeffli.site">Jiefeng Li</a>,
      <a href="https://www.mvig.org">Cewu Lu</a>`,
    venueHtml: `<strong><em>ICCV</em>, 2021</strong>`,
    linksHtml: `<a href="https://lixiny.github.io/CPF">project</a>
      /
      <a
      href="https://openaccess.thecvf.com/content/ICCV2021/html/Yang_CPF_Learning_a_Contact_Potential_Field_To_Model_the_Hand-Object_ICCV_2021_paper.html">paper</a>
      /
      <a
      href="https://openaccess.thecvf.com/content/ICCV2021/supplemental/Yang_CPF_Learning_a_ICCV_2021_supplemental.pdf">supp</a>
      /
      <a href="https://arxiv.org/abs/2012.00924">arxiv</a>
      /
      <a href="https://github.com/lixiny/CPF">code</a>
      /
      <a href="https://zhuanlan.zhihu.com/p/406470702">知乎</a>`,
    abstractHtml: `We highlight contact in the hand-object interaction modeling task by proposing an
      explicit representation named Contact Potential Field (CPF). In CPF, we treat each contacting
      hand-object
      vertex pair as a spring-mass system, Hence the whole system forms a potential field with minimal
      elastic
      energy
      at the grasp position.`
  },
  {
    id: "physical-ai",
    authorRole: "other",
    media: {
      // Official book cover: https://internrobotics.github.io/physical-AI-book/images/monograph/cover-v4.png
      image: "images/physical-ai_cover.webp",
      ratio: "2 / 3",
      listRatio: "1 / 1"
    },
    titleHref: "https://arxiv.org/abs/2610.27045",
    titleHtml: `Physical AI: Concepts, Techniques, and Challenges`,
    authorsHtml: `<a href="https://wnzhang.net/">Weinan Zhang</a>, <a>Chunhua Shen</a>,
      <a>Tianfan Xue</a>, <a>Bin Zhao</a>, <a>Bingqi Jiang</a>, <a>Zihan Guo</a>,
      <a>Zicai Cui</a>, <a>Yang Li</a>, <a>Ming Zhou</a>, <a>Xinyuan Chen</a>,
      <a>Lihe Ding</a>, <a>Xiao Chen</a>, <a>Yujin Wang</a>, <a>Shi Guo</a>,
      <a>Junting Dong</a>, <a>Tao Lu</a>, <a>Xing Shen</a>, <a>Haoyu Guo</a>,
      <a>Yao Mu</a>, <a>Haiyong Yu</a>, <a>Haoxiang Ma</a>, <a>Fuxian Huang</a>,
      <a>Qiaojun Yu</a>, <a>Yunsong Zhou</a>, <strong>Kailin Li</strong>,
      <a>Zirui Wang</a>, <a>Yufei Xue</a>, <a>Weishuai Zeng</a>, <a>Tao Huang</a>,
      <a>Zhigang Wang</a>, <a>Junli Liu</a>, <a>Pengyuan Wu</a>, <a>Pingrui Zhang</a>,
      <a>Haotian Wang</a>, <a>Dongzhan Zhou</a>, <a>Jiafei Cao</a>, <a>Feng Yuan</a>,
      <a>Xinyi Ye</a>, <a>Quanli Xuan</a>, <a>Mulin Yu</a>, <a>Shangding Gu</a>,
      <a>Kaiwen Song</a>, <a>Dong Wang</a>, <a>Jiarui Li</a>, <a>Kehui Liu</a>,
      <a>Zhongjie Jia</a>, <a>Dongjiang Li</a>, <a>Jiacheng Bao</a>, <a>Haoran Yang</a>,
      <a>Zhaoqing Chen</a>, <a>Yiming Sun</a>, <a>Bowen Zhou</a>`,
    venueHtml: `<strong><em>arXiv</em>, 2026</strong>`,
    linksHtml: `<a href="https://internrobotics.github.io/physical-AI-book/">project page</a>
      /
      <a href="https://arxiv.org/abs/2610.27045">arxiv</a>`,
    abstractHtml: `This monograph examines physical AI as systems that perceive, model, and act on
      the physical world through feedback. It connects multimodal perception, physical data and
      simulation, world models, foundation models for manipulation and motor control, and
      hardware-software integration, and discusses the challenges of real-time execution,
      sim-to-real transfer, evaluation, and reliable deployment.`
  }
];
