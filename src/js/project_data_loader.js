const projects_data = {
    programming_panda: {
        project_name: "Programming Panda",
        youtube_link: "https://www.youtube.com/watch?v=P3MScGjg8cY&t=1s&ab_channel=AntorMorsalin",
        github_link: "https://github.com/antor-morsalin/programming-panda",
        embed_link: "https://www.youtube.com/embed/P3MScGjg8cY",
        info_intro: "Porgramming Panda is a GUI application which children can use to learn the fundamentals of programming language and write very basic codes to test out what they have learned. I created this app on my 2nd semester of my undergraduate program for Introduction to Object Oriented Programming 1 course project. At that time I really wanted to make something way different and uique from the rest of the class and after brainstorming, I came up with Programming Panda.",
        info_insight: "Creating this app after less than 6 months of coding was a big challenge since I did not know much of data structures and algorithms at that time. So to write the code the compiles the user written code(Simplified Syntax), I had to use brute force approaches mostly and it took me a lot of thinking to implement the code for 'for-loop'. Looking back, it would have been much easier if I knew even the basic data strucutre back then, it was really tough for me to create the code for compilation at that time.",
        info_tech_stack: "Java was at the core of this application and Java Swing was used for the UI as these were in the requirements of the course project. Java File system was used to store information that was necessary to store, mainly the code the the user inputs and the compied code and some additional data. I used Canva to make the UI designs before implementing it on the application."
    },
    medi_track: {
        project_name: "MediTrack",
        youtube_link: "https://www.youtube.com/watch?v=QND6k1kVb0w&t=9s&ab_channel=AntorMorsalin",
        github_link: "https://github.com/antor-morsalin/MediTrack",
        embed_link: "https://www.youtube.com/embed/QND6k1kVb0w",
        info_intro: "MediTrack is a GUI application that lets pharmacy owners track their inventory across multiple outlets. I created this app for Object Oriented Prgramming 2 course project on my 4th semester.",
        info_insight: "By the time I created this app, I was very familiar to the principles of object oriented programming and had an easier time implementing the features that I decided to include. This project lets a pharmacy owner create several outlets inside the application and manage the inventory of each of the outlet as they like. The app has a demo list of medicines from which the user can add a stock of medicines with expiry date than they can check in the inventory section. I included a search option in the medicine list where the user can search medicine based on name, type, company and even get all the similar meds of a particular medicine with just one click. The user can discard of any medicine in the inventory section as they pleases. I followed additional principles such as parameterized sql query and modularity which I picked up along the way.",
        info_tech_stack: "C# was the primary language used in the project along with Windows Forms for UI. For database, MS SQL was used which was great for the specific project. I used Canva to make the UI designs before implementing it on the application."
    },
    robo_arm: {
        project_name: "Wirelessly Controlled Dual Axis Robotic Arm",
        youtube_link: "https://www.youtube.com/watch?v=T5zV3wkLKEY&ab_channel=AntorMorsalin",
        github_link: "https://github.com/antor-morsalin/Wireless-Dual-Axis-Robotic_Arm_Control",
        embed_link: "https://www.youtube.com/embed/T5zV3wkLKEY",
        info_intro: "For my Microprocessor and Embedded System Project, I decided to make a dual axis robotic arm that a person can control by waving and moving their hand to the direction they want to. When I was a kid, I saw a video where a fighter jet pilot was moving his head and the attached gun below the jet was following the direction of the pilot's head. It looked magnificent to me. So after learning the fundamentals of microporcessor alond with other Electrical Engineering fundamentals in the previous courses, I knew that I had to make something similar to what I saw in that video.",
        info_insight: "Although at first the idea looks really hard to implement, I problem down into several pieces. Measuring the coordinates/angles of my hand, sending them to the servo motors, setting those values to the servo motors. Now all of these individual problems are super easy to implement. To capture my coordinate/angles, I used MPU9250 but the magnetometer inside it was faulty so I ended up using it like a MPU6050. The measuring of YAW angle was a big challenge as I manually had to test it again and again, attach several filters to it intuitively to make it work. I wasn't really familiar with the mathematics of deriving roll, pitch and yaw from accelerometer and gyroscope so I had to comeup with not so efficient solution to this problem in the short time I had, but it still worked out well so I am not complaining. I recorded the angles in one ESP-32 and using ESP-NOW, I sent these values wirelessly to another ESP-32 which then set the values of the angles to the servo motors. It obviously wasn't working well at first but after a lot of debugging, testing and updating the parameters, I was happy with the final result.",
        info_tech_stack: "I used two ESP-32 for the microprocessors, ESP-NOW for wireless transmission of the angle data and C++ to program the two ESP-32" 
    },
    ann_heart_disease: {
        project_name: "Deep Learning (ANN) - Heart Disease Prediction",
        youtube_link: "https://www.youtube.com/watch?v=12_ApvYADpg&ab_channel=AntorMorsalin",
        github_link: "https://github.com/antor-morsalin/Deep-Learning-ANN---Heart-Diseases-Prediction",
        embed_link: "https://www.youtube.com/embed/12_ApvYADpg",
        info_intro: "This is a Deep Learning project where I have created an ANN model that predicts risks of heart attack. I have used UCI Heart Disease Dataset in order to train, test and evaluate the model.",
        info_insight: "I have spend months learning about deep learning fundamentals, theory and so on. The goal for this project was to implement things I have learned so far. While developing the model, I ran a lot of experiments that gave me a lot of insight about deep learning. The theories and fundamentals I learned really reflected on this project.",
        info_tech_stack: "I used PyTorch, Sklearn, Pandas, Matplotlib and Numpy for data analysis, data pre-processing, developing the ANN architecture, running experiments to determine the hyper parameters and finally evaluate and visualize and training and test accuracy of the model."
    },
    yelpcamp: {
        project_name: "YelpCamp",
        youtube_link: "https://www.youtube.com/watch?v=rYU3a1sizNU",
        github_link: "https://github.com/antor-morsalin/YelpCamp",
        embed_link: "https://www.youtube.com/embed/rYU3a1sizNU",
        info_intro: "This is a website for posting/reviewing campgrounds. This is the final project of a popular udemy web app development course from Colt Steel and this is my version of the project.",
        info_insight: "This was my first CRUD web app after I got the hang of web app development. Through this project, I could understand how a real life application in designed and how different parts of the program eg front end, backend, database, 3rd party apis and middleware, cloud hosting, file upload etc. come together to form a single functional project. Through this project, I also had great insight on authentication, authorization, protecting the routes, denying invalid access and so on.",
        info_tech_stack: "I used Express for backend, MongoDB for storing data, Tailwind for frontend, ejs for html templates, MVC architecture along with rest api design. I also used CLOUDINARY for hosting the images that are uploaded to the website."       
    },
    explored: {
        project_name: "Explored",
        youtube_link: "https://www.youtube.com/watch?v=GSj-T0uxx5A",
        github_link: "https://github.com/antor-morsalin/explored",
        embed_link: "https://www.youtube.com/embed/GSj-T0uxx5A",
        info_intro: "This is a travel forum website where people post their detailes travel experience to various places. People can also interact with other people's travel log through comments, review and add other travel log to wish-list. I along with a friend developed this application for our Web Technologies course at our university",
        info_insight: "This was my second web app project and it was really amazing to come up with and original idea and fully implement it. Although I used vanilla PHP, I could build the backend architecture of the project very fast with MVC and Restful api because previously I focused on understanding the principles and design patterns of backend engineering with Express and MongoDB rather than blindly memorizing the function names. I also developed a simple framework to help us add functionalities super fast.",
        info_tech_stack: "I used Vanilla PHP for backend, MySql for database and Tailwind for frontend."       
    },
    norman_board: {
        project_name: "Norman Board",
        youtube_link: "https://www.youtube.com/watch?v=Ud333_WI4rI",
        github_link: "https://github.com/antor-morsalin/Normania",
        embed_link: "https://www.youtube.com/embed/Ud333_WI4rI",
        info_intro: "Normania is a tangible programming system I developed as a project for my Human-Computer Interaction course. It allows children to arrange physical programming blocks on a board, which the system recognizes and converts into executable Python code. The goal is to make early programming more interactive and allow children to focus on logic and problem-solving rather than memorizing syntax.",
        info_insight: "Normania was motivated by how I see the future of programming changing. As AI increasingly takes over much of the actual code generation, our role will shift more toward engineering the logic, designing systems, and solving problems. If the way we program is changing, I believe the way we teach programming should change as well. Instead of beginning with syntax and memorization, children should begin by learning how to think logically and construct solutions. Normania explores that idea through a tangible, child-friendly programming experience.",
        info_tech_stack: "Normania is built primarily in Python. It uses OpenCV and ArUco markers to recognize the physical programming blocks, NumPy and Pillow for image processing, and Tkinter/CustomTkinter for the user interface. A custom parser then interprets the detected blocks and converts their logic into executable Python code."       
    },
    ae_cnn: {
        project_name: "Training CNN via Auto-Encoder for Classifying Satellite Images with Uncertain Distortions",
        youtube_link: "https://www.youtube.com/watch?v=6mR0psiCToI",
        github_link: "https://github.com/antor-morsalin/auto_encoded_cnn_satellite_img_classification",
        embed_link: "https://www.youtube.com/embed/6mR0psiCToI",

        info_intro: "In this project, I tested whether an autoencoder could make satellite image classification more resistant to distortions that the classifier had not seen during training. Using the EuroSAT dataset, I trained both the standard CNN and the autoencoder only on clean images, so the models had no exposure to the distorted test images during training. The reconstructed clean images from the autoencoder were then used to train a second CNN with the same architecture as the baseline. Finally, I introduced Gaussian blur of varying intensity only at test time to see how well each approach could handle uncertain distortion, with no leakage of distorted data into training.",

        info_insight: "The difference under distortion was substantial. The standard CNN achieved 92.12% accuracy on clean images, but dropped to 61.14% after blur was introduced—a loss of 30.98 percentage points. The autoencoder-based model went from 88.69% to 80.12%, losing only 8.57 points. The same pattern appeared in F1 score: the standard CNN fell from 91.95% to 59.85%, a 32.10-point drop, whereas the autoencoder pipeline fell from 88.39% to 80.05%, a drop of only 8.34 points. On the distorted test set, the autoencoder pipeline finished 18.98 accuracy points and 20.20 F1 points ahead of the standard CNN. The standard CNN had a small advantage on clean data, but once the images were distorted, the difference in robustness was very large.",

        info_tech_stack: "I used Python and PyTorch to build and train the CNN and autoencoder, Torchvision for the EuroSAT dataset and image transformations, Scikit-learn for dataset splitting and evaluation metrics, and Pandas and Matplotlib for analyzing and visualizing the results."
    },

    bhv_qnt: {
        project_name: "Behavior-Aware Quantization Sensitivity Analysis for Lightweight CNNs",
        youtube_link: "https://youtu.be/e9yOxYCeZZY",
        github_link: "https://github.com/antor-morsalin/QuantizationBehaviorAnalysis",
        embed_link: "https://www.youtube.com/embed/e9yOxYCeZZY",

        info_intro: "In this project, I explored how quantization affects lightweight CNNs, not only in terms of accuracy but also in how they make predictions. I fine-tuned five architectures—MobileNetV2, MobileNetV3-Small, ShuffleNetV2, SqueezeNet 1.1, and EfficientNet-B0—on the Bangladeshi Crops Disease Dataset, containing 31,053 images across 15 classes. I then applied symmetric INT8 weight-only quantization to evaluate how much accuracy the models retained after reducing weight precision. However, accuracy alone does not reveal how a model's prediction patterns change. To investigate this, I developed a behavior-aware sensitivity heuristic that combines accuracy differences with changes in row-normalized confusion matrices. I used this metric to analyze MobileNetV2's 17 inverted residual blocks individually and then performed selective quantization, progressively adding blocks from least to most sensitive.",

        info_insight: "The results showed that all five architectures maintained over 95% classification accuracy after quantization, with relatively small changes from their original performance. MobileNetV2, for example, retained 96.86% accuracy compared to its original 97.13%, a drop of only 0.27 percentage points. The block-wise experiments revealed something more interesting: different blocks responded very differently to quantization, and some exhibited noticeable behavioral changes despite almost no loss in accuracy. For instance, quantizing block 4 produced no change in overall accuracy, yet its confusion-matrix difference score was 0.142. Block 1 was identified as the most sensitive, producing the largest degradation when quantized. The behavioral difference and accuracy difference showed positive correlations of 0.71 during individual block analysis and approximately 0.77 during selective quantization. These findings demonstrated that accuracy and prediction behavior are related but not interchangeable, and that examining both provides a more informative way to evaluate quantization sensitivity.",

        info_tech_stack: "I used Python and PyTorch to fine-tune the CNN architectures and implement symmetric INT8 weight-only quantization. TorchVision provided the pretrained models and image transformations, while NumPy and Scikit-learn were used for numerical operations, confusion-matrix analysis, and evaluation metrics. I used Matplotlib to visualize the quantization results, compare model performance, and analyze the sensitivity of individual convolutional blocks."
    },
    spam_detect: {
    project_name: "SMS Spam Detection Using TF-IDF and PyTorch",
    youtube_link: "https://youtu.be/1O0f-7fhKdk",
    github_link: "https://github.com/antor-morsalin/SMS-Spam-Detection-With-NLP-and-MLP",
    embed_link: "https://www.youtube.com/embed/1O0f-7fhKdk",

    info_intro: "In this project, I implemented an end-to-end natural language processing pipeline to classify SMS messages as spam or ham. I performed text cleaning, word tokenization, stopword removal and Snowball stemming before converting the processed text into numerical vectors using TF-IDF. To prevent data leakage, I fitted the vectorizer only on the training dataset and used the learned vocabulary and IDF weights to transform the test dataset. I then developed and trained a lightweight neural network with 94,921 trainable parameters.",

    info_insight: "The primary goal of this project was to gain practical insight into how textual information can be represented numerically and used for classification. I explored how TF-IDF generates fixed-length vectors, how sparse matrices efficiently represent high-dimensional textual data, and how a relatively small neural network can perform effectively on a text classification task. The model achieved 98.45% accuracy, 98.32% precision, 89.31% recall and a 93.60% F1 score on the test dataset, while maintaining fewer than 100,000 trainable parameters.",

    info_tech_stack: "I used Python and Pandas for data loading and preprocessing, NLTK for tokenization, stopword removal and Snowball stemming, Scikit-learn for label encoding, stratified train-test splitting, TF-IDF vectorization and performance evaluation, PyTorch for developing and training the neural network, and Matplotlib for visualizing the results."
},

}



const queryString = window.location.search;  

const params = new URLSearchParams(queryString);

const name = params.get("name");

//console.log(name);

const project_data =  projects_data[name];

//console.log(project_data)


const project_name = document.getElementById('project-name');
const youtube_link = document.getElementById('youtube-link');
const github_link = document.getElementById('github-link');
const video = document.getElementById('project-video');
const info_intro = document.getElementById('info-intro');
const info_insight = document.getElementById('info-insight');
const info_tech_stack = document.getElementById('info-tech-stack');

project_name.textContent = project_data['project_name'];
youtube_link.href = project_data['youtube_link'];
github_link.href = project_data['github_link'];
video.src = project_data['embed_link'];
info_intro.textContent = project_data['info_intro'];
info_insight.textContent = project_data['info_insight'];
info_tech_stack.textContent = project_data['info_tech_stack'];

