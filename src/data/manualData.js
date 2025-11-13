export const manualData = {
  title: "Montreal Forced Aligner (MFA) Manual",
  subtitle: "A Comprehensive Guide to Speech Phonetic Analysis and Pronunciation Validation",
  
  sections: [
    {
      id: "introduction",
      number: "1",
      title: "Introduction to Montreal Forced Aligner (MFA)",
      subsections: [
        {
          id: "what-is-mfa",
          number: "1.1",
          title: "What is the Montreal Forced Aligner?",
          content: `
            <p>The <strong>Montreal Forced Aligner (MFA)</strong> is a fundamental tool for phonetic analysis and pronunciation validation.</p>
            
            <p>MFA is a "force aligner" whose purpose is to take an audio file and its corresponding text transcription, and automatically <em>calculate the exact start and end time of each word and each sound (phoneme)</em> within that audio. This is crucial for:</p>
            
            <ol>
              <li><strong>Pronunciation Validation:</strong> Aligns the ideal text with the way it's actually spoken, allowing researchers or other software systems to judge pronunciation accuracy.</li>
              <li><strong>Data Segmentation:</strong> Creates perfectly labeled datasets for linguistic research or for training speech recognition models.</li>
            </ol>
            
            <div class="callout">
              <h4>The Magic of Alignment ✨</h4>
              <p>Explore the fundamental principles, such as Hidden Markov Models (HMMs), that allow the software to "listen" and align sounds with such precision.</p>
            </div>
            
            <div class="callout">
              <h4>Practical Application in Research 🎙</h4>
              <p>Analyze a specific use case, such as how linguists use MFA to study dialectal variations or how it's applied in creating language teaching systems.</p>
            </div>
            
            <div class="callout">
              <h4>Data Preparation ⚙</h4>
              <p>Discuss the essential steps to prepare your audio files and transcriptions so that MFA can process them successfully.</p>
            </div>
          `
        }
      ]
    },
    {
      id: "hmm-theory",
      number: "2",
      title: "The Magic of Alignment: Hidden Markov Models",
      subsections: [
        {
          id: "what-are-hmms",
          number: "2.1",
          title: "What are HMMs?",
          content: `
            <p><strong>Hidden Markov Models (HMMs)</strong> form the theoretical foundation of the Montreal Forced Aligner.</p>
            
            <p>Imagine you have a very detailed map of all the sounds of a language (the Acoustic Model). This map is not just a list of sounds, but a probabilistic network that knows:</p>
            
            <ol>
              <li><strong>How each phoneme sounds:</strong> For example, how the "p", "a", "s", etc. sound, including their normal pronunciation variations.</li>
              <li><strong>How likely one phoneme is to follow another:</strong> For example, if you say the word "casa", the model knows that after the /k/ phoneme, a vowel should come, not a phoneme like /s/.</li>
            </ol>
            
            <p>When you input the audio and transcription ("casa"), the Montreal Aligner forces the model to follow the phoneme route that corresponds to your word. What the HMM does is find the most probable path through the audio that matches the phoneme sequence from your transcription. It's like finding the fastest route on a GPS that must visit a mandatory sequence of points.</p>
            
            <p>This process guarantees forced alignment: the text imposes the sound sequence, and the software simply finds the best temporal fit.</p>
            
            <p>To understand how MFA "listens", we can focus on two key components:</p>
            
            <ul>
              <li><strong>The Acoustic Model:</strong> The "trained ear" for recognizing sound patterns.</li>
              <li><strong>The Lexicon:</strong> A dictionary that indicates the phoneme sequence for each word (e.g.: 'cat' → /k/ /æ/ /t/).</li>
            </ul>
          `
        }
      ]
    },
    {
      id: "acoustic-model",
      number: "3",
      title: "The Acoustic Model: The Trained Ear",
      subsections: [
        {
          id: "acoustic-model-intro",
          number: "3.1",
          title: "Introduction to the Acoustic Model",
          content: `
            <p>The Acoustic Model is really the key component that gives the Montreal Aligner (MFA) its "listening" and phonetic validation capability.</p>
            
            <p>The Acoustic Model doesn't listen to sound the way we do. Instead of perceiving a complex sound, what it does is extract numerical characteristics (features) from the audio to simplify it and make it measurable.</p>
            
            <p>The most common characteristic that MFA uses is <strong>Mel-Frequency Cepstral Coefficients (MFCCs)</strong>. Think of this:</p>
            
            <ul>
              <li>Each small audio segment (for example, 10 milliseconds) is converted into a numerical vector.</li>
              <li>This vector is like the sound's fingerprint: it describes energy in different frequency bands (simulating how the human ear perceives sound). It's a compact representation that allows the machine to differentiate an /æ/ from an /e/ or an /s/.</li>
            </ul>
            
            <p>The Acoustic Model is the immense trained database that knows what MFCC patterns (what fingerprints) correspond, probabilistically, to each phoneme and its variations.</p>
          `
        },
        {
          id: "mfcc-science",
          number: "3.2",
          title: "The Science of MFCCs: From Audio Wave to Numerical Vector",
          content: `
            <p>The science of MFCC (Mel-Frequency Cepstral Coefficients), the way the computer converts audio into numbers it can actually understand. It's the core of how the Montreal Aligner "listens" to pronunciation.</p>
            
            <p>MFCC calculation transforms a complex audio signal into a compact "fingerprint" of sound energy, imitating how the human ear processes it.</p>
            
            <p>The process can be summarized in these key steps:</p>
            
            <table>
              <thead>
                <tr>
                  <th>Step</th>
                  <th>Name</th>
                  <th>Purpose</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td>Framing</td>
                  <td>Continuous audio is divided into small segments (frames), typically 10 to 25 milliseconds. This is done because phoneme characteristics are considered stable in very short periods.</td>
                </tr>
                <tr>
                  <td>2</td>
                  <td>Fast Fourier Transform (FFT)</td>
                  <td>Converts the time signal (audio wave) to the frequency domain. This tells us what frequencies are present and with what intensity (energy).</td>
                </tr>
                <tr>
                  <td>3</td>
                  <td>Mel-Filter Bank</td>
                  <td>This is crucial: the computer uses a set of triangular filters distributed according to the Mel scale. This scale is not linear; it imitates human perception, which is more sensitive to pitch changes in low frequencies than in high frequencies.</td>
                </tr>
                <tr>
                  <td>4</td>
                  <td>Logarithm and DCT</td>
                  <td>The logarithm of each filter's energy is taken (modeling perceived loudness). Finally, the Discrete Cosine Transform (DCT) is applied to these logarithmic energies to decorrelate them and obtain the final MFCC vector (normally 12-13 coefficients).</td>
                </tr>
              </tbody>
            </table>
            
            <p>The result is a vector of 12 to 13 numbers for each small audio frame. This vector is the numerical signature of a sound, free of information that the human ear considers irrelevant, such as constant background noise or recording channel characteristics.</p>
          `
        },
        {
          id: "phoneme-states",
          number: "3.3",
          title: "Internal Phoneme States",
          content: `
            <p>We delve into the core of forced alignment: how the Hidden Markov Model (HMM) models movement and change within a single sound.</p>
            
            <p>A phoneme (like /s/, /æ/, or /t/) is never pronounced uniformly. The sound changes right at the beginning and right at the end due to coarticulation (the influence of neighboring sounds).</p>
            
            <p>To capture this temporal variation with precision, MFA doesn't treat a phoneme as a single unit, but as a sequence of states within an HMM, generally three states:</p>
            
            <ol>
              <li><strong>Initial State (On-set):</strong> Models the transition from the previous sound. For example, in "cat," the beginning of the /æ/ is influenced by the /k/ phoneme that just ended.</li>
              <li><strong>Middle State (Steady-State):</strong> Models the central, more stable, and "pure" part of the phoneme. This is where the sound reaches its main acoustic goal.</li>
              <li><strong>Final State (Off-set):</strong> Models the transition to the next sound. In "cat," the end of the /æ/ is influenced by the mouth preparation for the /t/ that follows.</li>
            </ol>
            
            <p>Visually, the HMM is like a flow graph (a finite state automaton) where each state has:</p>
            
            <ul>
              <li><strong>Emission Probability:</strong> The probability that a determined MFCC vector (the numerical "fingerprint") will be emitted while being in that state.</li>
              <li><strong>Transition Probability:</strong> The probability of moving to the next state or remaining in the current state.</li>
            </ul>
            
            <p>The aligner seeks the sequence of state transitions that best fits the sequence of MFCC vectors extracted from your audio.</p>
          `
        },
        {
          id: "viterbi-algorithm",
          number: "3.4",
          title: "Viterbi Algorithm: The Search for the Best Path",
          content: `
            <p>The <strong>Viterbi Algorithm</strong> is the key! It's the tool that takes the Acoustic Model (HMM) and the MFCCs from your audio to find the perfect alignment.</p>
            
            <p>Its central purpose is to answer this question:</p>
            
            <p><em>Given the audio (the sequence of MFCCs we observe), what is the most probable sequence of hidden states (the initial, middle, and final states of each phoneme) that generated it?</em></p>
            
            <p>Think of the alignment process as a labyrinth in time.</p>
            
            <ol>
              <li><strong>The Labyrinth:</strong> Each column of the labyrinth is a small audio segment (an MFCC frame).</li>
              <li><strong>The Paths:</strong> Each row represents a possible phoneme state (for example, the initial state of /k/, the middle state of /æ/, etc.).</li>
              <li><strong>The Objective:</strong> Viterbi doesn't just look for a path, but the unique path that has the maximum accumulated probability from beginning to end of the audio. This probability is calculated by multiplying:
                <ul>
                  <li><strong>Emission Probability:</strong> How well the current MFCC matches the current phoneme state.</li>
                  <li><strong>Transition Probability:</strong> How likely it is for the model to move from the previous state to the current state.</li>
                </ul>
              </li>
            </ol>
            
            <p>Viterbi uses a technique called Dynamic Programming. Instead of calculating all the billions of possible routes, it makes optimal decisions at each time step and immediately discards the least probable routes.</p>
            
            <p>As we continue to explore MFA's capabilities, we must acknowledge the importance of data preparation. High-quality transcriptions and properly formatted audio files are essential for accurate alignment results.</p>
          `
        }
      ]
    },
    {
      id: "lexicon-g2p",
      number: "4",
      title: "The Lexicon: The Sound Map",
      subsections: [
        {
          id: "lexicon-intro",
          number: "4.1",
          title: "Introduction to the Lexicon",
          content: `
            <p>If the Acoustic Model is the ear, the Lexicon is the pronunciation dictionary that tells the Montreal Aligner (MFA) which path to follow.</p>
            
            <p>The Lexicon is simply a list of all words known to the system, along with their official phonetic transcription.</p>
            
            <p><strong>Function:</strong> Acts as a bridge between text transcription (what you've written) and the Acoustic Model (the HMMs).</p>
            
            <table>
              <thead>
                <tr>
                  <th>Written Word</th>
                  <th>Phonetic Transcription (Example for English)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>cat</td>
                  <td>/k/ /æ/ /t/</td>
                </tr>
                <tr>
                  <td>five</td>
                  <td>/f/ /aɪ/ /v/</td>
                </tr>
              </tbody>
            </table>
            
            <p>When MFA receives your transcription, it consults the Lexicon to obtain the phoneme sequence. This sequence is what is used to construct the HMM of the complete word, which the Viterbi Algorithm then aligns with the audio's MFCCs.</p>
            
            <p><strong>Importance:</strong> The Lexicon is what makes the alignment forced. It tells Viterbi exactly what phoneme sequence it has to find in the audio. If the person mispronounces a word, Viterbi will force the alignment to the correct phonemes from the Lexicon, allowing quantification of how large the mismatch was (which can then be interpreted as a pronunciation error).</p>
          `
        },
        {
          id: "oov-words",
          number: "4.2",
          title: "The Problem of Unknown Words (OOV)",
          content: `
            <p>The Montreal Aligner (MFA) can only force-align a word if it has its phonetic transcription in the Lexicon (the dictionary).</p>
            
            <ul>
              <li><strong>The Problem:</strong> What happens if your audio transcription includes a proper name ("ChatGPT"), a brand ("Gemini"), or a neologism that didn't exist when the Lexicon was created?</li>
              <li><strong>The Consequence:</strong> If MFA doesn't have the phoneme sequence for that word, it can't construct the HMM for it, and the alignment stops or becomes very imprecise at that point.</li>
            </ul>
            
            <h4>The Backup: Grapheme-to-Phoneme (G2P)</h4>
            
            <p>The solution is a backup system called <strong>Grapheme-to-Phoneme Conversion (G2P)</strong>.</p>
            
            <ol>
              <li><strong>Activation:</strong> When MFA finds an OOV word, it sends it to the G2P model.</li>
              <li><strong>The "Rule":</strong> The G2P is a model that has been trained to learn the spelling-to-pronunciation rules of a language. For example, in English, the G2P learns that the letter sequence "th" almost always converts to the phoneme /θ/.</li>
              <li><strong>The Result:</strong> The G2P generates a phoneme sequence for the unknown word (e.g., "garden" → /g/ /ɑr/ /d/ /ən/).</li>
              <li><strong>The Use:</strong> This generated sequence is used temporarily to construct the HMM, allowing alignment to continue.</li>
            </ol>
            
            <p>Since the G2P has to generalize from patterns, how do you think it handles language exceptions or irregularities? For example, how would the G2P know that the "g" in "go" (/g/) sounds different from the "g" in "giraffe" (/dʒ/)?</p>
          `
        },
        {
          id: "learning-context",
          number: "4.3",
          title: "Learning by Context",
          content: `
            <p>The G2P doesn't work with a strict list of "human rules" (like "G before E sounds like X"). Instead, it's trained using machine learning on a vast database of written words and their correct phonetic transcriptions.</p>
            
            <p>The model learns to handle irregularities by focusing on letter context:</p>
            
            <ul>
              <li><strong>Doesn't look at just one letter:</strong> Looks at a window of surrounding letters (for example, the two letters before and the two letters after).</li>
              <li><strong>Finds probabilistic patterns:</strong> The model learns that if it sees the letter 'g' followed by 'u' and then 'e' or 'i' (as in "guide" or "guitar"), the probability that the phoneme is /g/ is very high.</li>
              <li><strong>Contrasts with exception:</strong> Instead, if it sees the letter 'g' followed directly by 'e' or 'i' (as in "giant" or "gift"), the probability that the phoneme is /dʒ/ (or /ʒ/ in some dialects) skyrockets.</li>
            </ul>
            
            <p>The G2P doesn't know the word, just the letter sequence and local context to predict the phoneme sequence.</p>
            
            <p>This statistical approach works very well for systematic language irregularities. However, what happens with real exceptions?</p>
            
            <p>Let's talk about loanwords. If the G2P for English encounters the French word "chef", how do you think it will try to predict its phonetic pronunciation (/ʃɛf/) if it only bases itself on English spelling rules like the 'ch' combination, which in English is usually pronounced /tʃ/ (as in "cheese")?</p>
            
            <ol>
              <li>Does it assume the pronunciation from the source language?</li>
              <li>Does it generate the most probable pronunciation according to English rules?</li>
              <li>Does it simply fail and produce an alignment error?</li>
            </ol>
          `
        },
        {
          id: "loanwords",
          number: "4.4",
          title: "G2P and Loanwords",
          content: `
            <p>Handling loanwords is one of their main weak points.</p>
            
            <p>When the Grapheme-to-Phoneme (G2P) model for a language (like English) encounters a loanword it doesn't know (an OOV), the following happens:</p>
            
            <ol>
              <li><strong>Applies Own Rules Forcibly:</strong> The model doesn't have the ability to switch to the source language's phonetic system (French, German, etc.). It's trained only on the letter-sound relationship of the target language (English). Therefore, it tries to generate the most probable pronunciation according to English rules.</li>
              <li><strong>Failure in Foreign Spelling:</strong> The problem is aggravated with rare letters or letter combinations that don't exist in native English. In the case of "chef":
                <ul>
                  <li>The 'ch' combination is very common in English but usually represents the /tʃ/ sound. If the model has never seen the French pronunciation /ʃ/, it will probably assign the English sound /tʃ/.</li>
                  <li>The 'e' at the end is usually silent in English, but in French it's pronounced /ɛ/. The G2P probably won't represent this correctly.</li>
                </ul>
              </li>
            </ol>
            
            <p>The result is an approximate pronunciation, based on English spelling, that could be very different from the native pronunciation expected when speaking. This leads to poor alignment in MFA, since the HMM model constructed doesn't match well with the actual audio.</p>
            
            <p>So, if we depend on G2P to generate a phonetic sequence for a word like "chef" or "psychology", and that prediction is incorrect or very inaccurate, what is the most reliable and practical solution to ensure that the Montreal Force Aligner (MFA) gets the correct alignment?</p>
          `
        },
        {
          id: "manual-solution",
          number: "4.5",
          title: "The Solution: Manual Intervention",
          content: `
            <p>Since the Montreal Force Aligner (MFA) is a forced aligner, the definitive solution is to force it with the correct information.</p>
            
            <ol>
              <li><strong>Bypass G2P:</strong> We must completely bypass the G2P's guesswork for that specific word.</li>
              <li><strong>Manual Entry:</strong> You must manually create an entry for the word and its intended phonetic transcription (the expected phoneme sequence) and add it to a project lexicon file.</li>
            </ol>
            
            <p>For example, if your G2P (based on English) poorly predicts the pronunciation of the word "chef", you manually correct it in your dictionary like this:</p>
            
            <table>
              <thead>
                <tr>
                  <th>Word</th>
                  <th>G2P Prediction (Inexact)</th>
                  <th>Correct Manual Entry</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>chef</td>
                  <td>/tʃɛf/ (based on English spelling)</td>
                  <td>/ʃɛf/ (with the /ʃ/ as in French)</td>
                </tr>
              </tbody>
            </table>
            
            <p>By adding this entry to your project lexicon, MFA will ignore the G2P prediction for that word and use your manual sequence. This guarantees that the constructed HMM is correct for the Viterbi Algorithm, resulting in accurate alignment.</p>
          `
        },
        {
          id: "ipa-alphabet",
          number: "4.6",
          title: "The Secret Alphabet",
          content: `
            <p>It's the <strong>International Phonetic Alphabet (IPA)</strong>, or a set derived from it, and it's the language that the Lexicon and Acoustic Model of the Montreal Aligner (MFA) speak.</p>
            
            <p>Why do we need a "Secret Alphabet"?</p>
            
            <p>Because written language (spelling) and spoken language (pronunciation) are often very different. For example, in English:</p>
            
            <ul>
              <li>The word "through" is written with 7 letters but has only one phoneme: /θruː/</li>
              <li>The word "fish" is written with 5 letters but has only two phonemes: /fɪʃ/</li>
            </ul>
            
            <p>The IPA provides a precise, universal system to represent sounds, independent of any particular language's spelling conventions. This allows MFA to work with any language, as long as there's a trained acoustic model and a lexicon in that language.</p>
            
            <p>Each symbol in the IPA represents a specific sound, and these symbols are used consistently across all languages, making it the perfect "language" for phonetic processing.</p>
          `
        }
      ]
    },
    {
      id: "data-preparation",
      number: "5",
      title: "Data Preparation and Installation",
      subsections: [
        {
          id: "installation",
          number: "5.1",
          title: "Installation Process",
          content: `
            <p>The Montreal Forced Aligner (MFA) is a powerful tool, but it requires specific dependencies and proper setup to function correctly.</p>
            
            <h4>Required Dependencies</h4>
            
            <ol>
              <li><strong>Python 3.7+:</strong> MFA is written in Python and requires version 3.7 or higher.</li>
              <li><strong>FFmpeg:</strong> This is the most important dependency for audio. FFmpeg is an essential software library for handling and converting all audio formats. MFA needs it to ensure that all audio files are processed correctly at 16 kHz (even if you've already done this, it uses it internally).</li>
            </ol>
            
            <h4>Installation (The Simplest Process)</h4>
            
            <p>The easiest and recommended way to install MFA is through the dedicated installers provided on their website, as they usually package all dependencies (including the necessary language models) for most users.</p>
            
            <p>If you already have Python and know how to use the pip package manager, you can also install it directly in your environment:</p>
            
            <pre><code>pip install montreal-forced-aligner
mfa configure --ffmpeg_path /path/to/your/ffmpeg</code></pre>
            
            <p>Once installed, MFA must download the language model for English (the Acoustic Model and Lexicon) before starting to align.</p>
            
            <p>We've installed the tool. The final and most rewarding step is running the alignment.</p>
          `
        },
        {
          id: "data-requirements",
          number: "5.2",
          title: "Data Requirements",
          content: `
            <p>For MFA to work effectively, your data must meet specific requirements:</p>
            
            <h4>Audio File Requirements</h4>
            
            <ul>
              <li><strong>Format:</strong> WAV format (preferably PCM, 16-bit)</li>
              <li><strong>Sample Rate:</strong> 16 kHz (this is crucial for MFCC extraction)</li>
              <li><strong>Channels:</strong> Mono (single channel) recommended</li>
              <li><strong>Quality:</strong> Clear speech with minimal background noise</li>
              <li><strong>Duration:</strong> Reasonable segments (typically 1-30 seconds per file works well)</li>
            </ul>
            
            <h4>Text File Requirements</h4>
            
            <ul>
              <li><strong>Format:</strong> Plain text files (.txt)</li>
              <li><strong>Naming:</strong> Must have the same name as corresponding audio files (e.g., "speech1.wav" and "speech1.txt")</li>
              <li><strong>Content:</strong> Exact transcription of the audio content</li>
              <li><strong>Encoding:</strong> UTF-8 encoding recommended</li>
              <li><strong>Clean Text:</strong> No punctuation marks unless specifically needed for phonetic analysis</li>
            </ul>
            
            <h4>Directory Structure</h4>
            
            <p>Organize your files in a clear directory structure:</p>
            
            <pre><code>project_directory/
├── audio_files/
│   ├── sample1.wav
│   ├── sample2.wav
│   └── ...
├── text_files/
│   ├── sample1.txt
│   ├── sample2.txt
│   └── ...
└── output/
    └── (MFA will create results here)</code></pre>
          `
        }
      ]
    },
    {
      id: "command-line",
      number: "6",
      title: "Command Line Usage",
      subsections: [
        {
          id: "basic-command",
          number: "6.1",
          title: "The Magic Command",
          content: `
            <p>The execution line that takes your clean audio and text files, processes them with the trained Acoustic Model, and generates the final alignments.</p>
            
            <p>The main command in the terminal is <code>mfa align</code>.</p>
            
            <h4>🪄 Command Structure</h4>
            
            <p>You need to provide MFA with three key arguments:</p>
            
            <table>
              <thead>
                <tr>
                  <th>Parameter</th>
                  <th>Description</th>
                  <th>Example</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Input Path</td>
                  <td>Directory containing .wav and .txt files</td>
                  <td>/path/to/audio_text_files/</td>
                </tr>
                <tr>
                  <td>Language Model</td>
                  <td>Name of acoustic model to use (e.g., english)</td>
                  <td>english</td>
                </tr>
                <tr>
                  <td>Output Path</td>
                  <td>Directory where results will be saved</td>
                  <td>/path/to/alignment_results/</td>
                </tr>
              </tbody>
            </table>
            
            <h4>Example Execution</h4>
            
            <p>Assuming you've installed MFA and the English language model for your Python version, the command would look like this:</p>
            
            <pre><code>mfa align /path/to/audio_text_files/ english /path/to/alignment_results/</code></pre>
            
            <p>When you execute this, MFA automatically:</p>
            
            <ol>
              <li>Verifies the audio and text files</li>
              <li>Calculates MFCCs for each audio</li>
              <li>Constructs triphone models for each word (using the Lexicon and, if necessary, G2P)</li>
              <li>Executes the Viterbi Algorithm to find the maximum probability alignment</li>
              <li>Saves the results in the output folder</li>
            </ol>
            
            <p>To make sure you're ready to execute, based on what we discussed about Data Preparation, what would happen if the input folder contained an audio file that doesn't have a corresponding text transcription file? How do you think MFA would handle that situation?</p>
          `
        }
      ]
    },
    {
      id: "output-formats",
      number: "7",
      title: "Output Formats and Analysis",
      subsections: [
        {
          id: "textgrid-format",
          number: "7.1",
          title: "Praat TextGrid Format",
          content: `
            <p>When the Montreal Force Aligner (MFA) finishes executing the Viterbi Algorithm, it doesn't just give you a "yes" or "no" of the alignment; it delivers a detailed file with exact timestamps for each word and phoneme.</p>
            
            <p>The most important and universally used output format is the <strong>Praat TextGrid (.TextGrid)</strong>.</p>
            
            <ul>
              <li><strong>What is it?</strong> It's a structured text file that defines "layers" or levels (tiers) of annotation throughout an audio file.</li>
              <li><strong>Content:</strong> For each audio file you aligned, MFA will create a .TextGrid that contains at least two levels:
                <ol>
                  <li><strong>Word Tier:</strong> Shows the start and end time of each word in the transcription.</li>
                  <li><strong>Phone Tier:</strong> Shows the start and end time of each phoneme within those words (including the 3 states of the HMMs).</li>
                </ol>
              </li>
            </ul>
            
            <p>The advantage of this format is that it can be loaded into phonetic software like Praat, allowing visual validation of pronunciation.</p>
            
            <p>To understand how this is used for phonetic validation, what do you think a phonetician would see in the Praat TextGrid that would indicate a pronunciation error or poor alignment, even without listening to the audio?</p>
            
            <ol>
              <li>An extremely short or long phoneme duration?</li>
              <li>Or the name of a phoneme that doesn't correspond to the original transcription?</li>
            </ol>
          `
        },
        {
          id: "duration-analysis",
          number: "7.2",
          title: "Duration as an Error Indicator",
          content: `
            <p>The Montreal Force Aligner (MFA) uses the Viterbi Algorithm to find the maximum probability path (the best fit) through the audio.</p>
            
            <ol>
              <li><strong>Normal Duration:</strong> A well-pronounced and aligned phoneme will have a duration that is expected and probabilistically high for its Hidden Markov Model (HMM).</li>
              <li><strong>Anomalous Duration:</strong> If MFA assigns a duration of only 10 ms to a vowel like /æ/, or a duration of 500 ms to an occlusive consonant like /t/, this is a sign that the model didn't find a good acoustic match with the expected pattern. The model was forced to "jump" quickly through the phoneme states, or get stuck in one of them.</li>
            </ol>
            
            <p>A phonetician would see this anomalous duration in the Praat TextGrid and immediately suspect there's a pronunciation problem (the speaker didn't say what was expected) or an error in the transcription.</p>
            
            <p>Although duration is the key visual indicator in the .TextGrid, the true validation of pronunciation is based on how well your audio's MFCCs match the expected Acoustic Model.</p>
            
            <p>If two speakers say the word "cat", and MFA perfectly aligns both audios (same phoneme durations), what other data do you think we could get from the software to quantify which of the two had better pronunciation?</p>
            
            <ol>
              <li>The logarithmic probability (Log-Likelihood) of the Viterbi path</li>
              <li>The spectrogram of the recording</li>
            </ol>
          `
        },
        {
          id: "log-likelihood",
          number: "7.3",
          title: "Log-Likelihood: The Quality Score",
          content: `
            <p>The <strong>Log-Likelihood</strong> is the numerical value that the Montreal Force Aligner (MFA) uses to quantify alignment quality:</p>
            
            <ol>
              <li><strong>Measures the Match:</strong> When the Viterbi Algorithm finds the most probable path through the HMM chain, the Log-Likelihood is the accumulated probability of that path.</li>
              <li><strong>Quantifies Quality:</strong>
                <ul>
                  <li>A higher Log-Likelihood value (less negative) means the speaker's audio matched very well with the acoustic probabilities of the Hidden Markov Models (HMMs). This indicates excellent pronunciation.</li>
                  <li>A lower Log-Likelihood value (more negative) means the audio was a poor fit to the HMMs, even if MFA managed to align the duration. This indicates poor pronunciation.</li>
                </ul>
              </li>
            </ol>
            
            <p>In summary: Two alignments can have the same duration, but the one with a higher Log-Likelihood had better acoustic quality throughout that duration.</p>
            
            <p>We've thoroughly explored the "pills" of the Montreal Force Aligner, from theory (HMMs, Viterbi, Log-Likelihood) to practice (data preparation, commands).</p>
          `
        }
      ]
    },
    {
      id: "key-concepts",
      number: "8",
      title: "Five Key Ideas of the Montreal Force Aligner (MFA)",
      content: `
        <ol>
          <li><strong>The Alignment Engine (HMMs and Viterbi):</strong> MFA uses Hidden Markov Models (HMMs) to model phonemes and the Viterbi Algorithm to find the maximum probability path (the best fit) between ideal text and real audio.</li>
          
          <li><strong>The "Ear" (MFCCs and 16 kHz):</strong> Audio is transformed into a numerical fingerprint called Mel-Frequency Cepstral Coefficients (MFCCs). This transformation requires audio to be sampled at 16 kHz to capture all essential speech frequencies (up to 8 kHz) to distinguish phonemes like fricatives /s/ and /f/.</li>
          
          <li><strong>The Precision (Triphones):</strong> To handle coarticulation (the influence of neighboring sounds), MFA doesn't use simple phoneme models (monophones), but Triphones. These models take into account the previous and next phoneme (e.g., /k - æ + t/) for much more precise alignment.</li>
          
          <li><strong>The Roadmap (Lexicon and G2P):</strong> The Lexicon (phonetic dictionary) provides the ideal phoneme sequence for each word (forced alignment). If a word isn't in the dictionary (OOV), the Grapheme-to-Phoneme (G2P) model is used as backup to predict the phonemic sequence.</li>
          
          <li><strong>The Quantification (Log-Likelihood):</strong> The final quality of pronunciation isn't measured only by phoneme duration, but by the Logarithmic Probability (Log-Likelihood) of the Viterbi path. A higher value indicates better acoustic match and therefore higher quality pronunciation.</li>
        </ol>
      `
    },
    {
      id: "modern-comparison",
      number: "9",
      title: "Comparison with Modern Deep Learning Models",
      subsections: [
        {
          id: "end-to-end-models",
          number: "9.1",
          title: "End-to-End Models and the End of the Lexicon",
          content: `
            <p>How Deep Learning models are changing the need for the Lexicon that was so vital to the Montreal Aligner (MFA).</p>
            
            <p>Recall that, in MFA, the Lexicon acted as the phonetic roadmap. It told the Viterbi Algorithm the exact phoneme sequence (for example, /k/, /æ/, /t/ for "cat") it had to look for. Without that roadmap, forced alignment was impossible.</p>
            
            <p>Modern models, like those based on Transformer architectures (for example, those using the idea of Wav2Vec), have adopted an "end-to-end" approach. These systems train a large neural network to go from the sound wave directly to the final text.</p>
            
            <p>The key question is: If a Deep Learning model can go directly from the audio signal to the final written word (the text), what function of the Lexicon is it essentially absorbing or making unnecessary? And why could this be a problem for phonetic precision?</p>
            
            <h4>💔 The End of the Explicit Lexicon</h4>
            
            <ol>
              <li><strong>Direct Learning (Grapheme-Centric):</strong> DL models aren't trained to go from sound wave to phoneme /k/ - /æ/ - /t/. They're trained to go from sound wave directly to the letter sequence or sub-words (grapheme units) that form the word "cat". The network learns internally and implicitly the relationship between an acoustic pattern and the letters 'c', 'a', 't', etc., without an intermediate layer of IPA phonemes.</li>
              
              <li><strong>Reduced Dependency:</strong> The DL model becomes its own G2P and Lexicon. You no longer need a linguist-created dictionary; the model learns pronunciation from the millions of hours of audio it consumes.</li>
            </ol>
            
            <h4>📉 The Implication for Phonetic Precision</h4>
            
            <p>The problem with this end-to-end approach is that it sacrifices the explicit phonetic detail that was MFA's strength.</p>
            
            <ul>
              <li><strong>Loss of Allophones:</strong> MFA gave you the timestamp for the phoneme /d/ and its allophones [d] (occlusive) and [ð] (fricative). An end-to-end model only gives you the timestamp for the letter 'd'.</li>
              
              <li><strong>Validation Difficulty:</strong> If your goal is pronunciation validation (knowing if a student pronounced well a key allophone, or if a dialect uses /r/ or /ɾ/), the DL model is less useful because it hides phonetic information in the network's internal layers.</li>
            </ul>
            
            <p>In summary: the DL model is better for transcription (saying <strong>what</strong> word was said), but MFA is better for phonetics (saying <strong>how</strong> the word was said).</p>
          `
        }
      ]
    },
    {
      id: "practical-applications",
      number: "10",
      title: "Practical Applications in Language Learning",
      subsections: [
        {
          id: "feedback-system",
          number: "10.1",
          title: "Log-Likelihood: The Secret Score",
          content: `
            <p>Remember, the Log-Likelihood is the score of how well the student's acoustic features (MFCCs) matched the expected Hidden Markov Models (HMMs) for a given sound.</p>
            
            <p>Let's use a very common challenge for English learners: distinguishing the single-tap /ɾ/ (as in "butter") from the rolled trill /r/ (as in "red").</p>
            
            <h4>Practical Scenario</h4>
            
            <ol>
              <li><strong>The student tries to say:</strong> the word "red" (with strong /r/).</li>
              
              <li><strong>The student pronounces:</strong> accidentally the soft version, "led" (with /ɾ/).</li>
              
              <li><strong>MFA will Force-Align:</strong> MFA tries to align the audio with the phoneme sequence provided by the transcription: /r/ - /ɛ/ - /d/.</li>
              
              <li><strong>The Score Drops:</strong> When the Viterbi Algorithm tries to pass the audio from the /ɾ/ sound through the HMM for the expected /r/ phoneme, the match is very poor. The Log-Likelihood for that /r/ phoneme will drop to a very low value (very negative) because the acoustic characteristics of /ɾ/ are very different from those of /r/.</li>
            </ol>
            
            <p>The feedback system detects that low Log-Likelihood in the /r/ phoneme and identifies it as the pronunciation weakness point.</p>
            
            <p>Knowing that the system has identified the /r/ phoneme with a very low score, how do you think the application should translate that number (the low Log-Likelihood) into a specific and useful recommendation for the student?</p>
          `
        },
        {
          id: "specific-feedback",
          number: "10.2",
          title: "Translation to Specific Feedback",
          content: `
            <p>In the scenario where the student pronounced /ɾ/ (soft) instead of the expected /r/ (strong):</p>
            
            <ol>
              <li><strong>Numerical Diagnosis:</strong> The Log-Likelihood for the /r/ HMM is very low.</li>
              
              <li><strong>Linguistic Inference:</strong> The system knows that the acoustic characteristics (MFCCs) of the produced sound aligned much better with the /ɾ/ phoneme (although it wasn't the target).</li>
              
              <li><strong>Actionable Feedback:</strong> The application translates the difference between /r/ and /ɾ/ into an articulation instruction:</li>
            </ol>
            
            <blockquote>
              <p>"Your 'r' sound in 'red' was too soft. Make sure your tongue vibrates several times quickly against the roof of your mouth (alveolar ridge) to produce the strong and vibrant sound."</p>
            </blockquote>
            
            <p>By comparing the received acoustic pattern with the expected acoustic pattern, the system can isolate the most relevant linguistic instruction.</p>
            
            <p>Now we know that the low score translates to a specific action. The next challenge is: How does the system know that it should recommend tongue vibration instead of, for example, opening the mouth wider?</p>
            
            <p>How does it connect the low Log-Likelihood to a specific articulatory instruction? This relates to what acoustic characteristics (such as high frequency energy or duration) are key to distinguishing one phoneme from another.</p>
          `
        },
        {
          id: "acoustic-articulatory",
          number: "10.3",
          title: "The Acoustic-Articulatory Connection",
          content: `
            <p>This takes us right to the heart of how computational phonetics becomes pedagogy. The system connects the low Log-Likelihood to the specific articulatory instruction through the distinctive acoustic characteristics of each phoneme.</p>
            
            <p>The system knows it should recommend tongue vibration because the failure in the /r/ sound (trill or strong) manifests with a specific absence of energy that can only be caused by a missing articulatory action.</p>
            
            <ol>
              <li><strong>HMM Expectation:</strong> The Hidden Markov Model (HMM) for the /r/ phoneme was trained with thousands of examples of vibration. Acoustically, tongue vibration (the trill) generates a pattern of multiple and rapid pulses of energy and silence (opening and closing of the tongue).</li>
              
              <li><strong>Audio Observation:</strong> If the speaker only produces the /ɾ/ sound (the simple "tap"), the audio will have only a single energy pulse followed by a vowel.</li>
              
              <li><strong>Numerical Diagnosis:</strong> The Viterbi Algorithm, when comparing the single pulse pattern with the multiple pulse pattern expected by the /r/ HMM, registers an extremely low Log-Likelihood.</li>
            </ol>
            
            <p>The feedback system has learned, through its training, that "low Log-Likelihood in the /r/ HMM" is equivalent to "absence of repetition/vibration of the tongue tip".</p>
            
            <p>To consolidate this idea, let's focus on the audio. What observable acoustic characteristic, visible in a spectrogram (the visual representation of frequency over time), does the vibrant /r/ consonant have that makes it an alignment challenge for MFA if the speaker doesn't produce it correctly?</p>
          `
        },
        {
          id: "spectrogram-signature",
          number: "10.4",
          title: "The Trill Signature in the Spectrogram",
          content: `
            <p>What makes the /r/ phoneme a challenge is that it's neither a continuous sound nor a simple silence. It's a rapid sequence of occlusions and openings.</p>
            
            <table>
              <thead>
                <tr>
                  <th>Phoneme</th>
                  <th>Articulatory and Acoustic Characteristic</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>/r/ (Strong Multiple Vibrant)</td>
                  <td><strong>Articulatory:</strong> Multiple rapid vibrations of the tongue tip (trill).<br><strong>Acoustic (Spectrogram):</strong> Very fast and alternating vertical dark and light bands (multiple energy and interruption pulses).</td>
                </tr>
                <tr>
                  <td>/ɾ/ (Soft Simple Vibrant)</td>
                  <td><strong>Articulatory:</strong> A single quick tap of the tongue tip (tap).<br><strong>Acoustic (Spectrogram):</strong> A single very brief interruption of energy, similar to a simple occlusive phoneme.</td>
                </tr>
              </tbody>
            </table>
            
            <p>The Hidden Markov Model (HMM) for the /r/ phoneme expects to see the acoustic pattern of multiple energy pulses in its MFCCs. If the student only produces one pulse (the /ɾ/ sound), the Viterbi Algorithm registers a very low Log-Likelihood because it can't align the "single pulse" pattern with the expected "multiple pulses" pattern.</p>
            
            <p>We've compared MFA's approach (HMMs) with Deep Learning (DL) models and saw why MFA remains superior for explicit phonetic feedback.</p>
            
            <p>To conclude this model comparison, MFA's challenge was the Need for Manually Labeled Data (requires a linguist to label thousands of hours). How do you think Deep Learning (like Wav2Vec) has resolved this need, allowing training models with hundreds of thousands of hours of audio?</p>
          `
        }
      ]
    }
  ]
};

// Function to build table of contents
export function buildTableOfContents() {
  const toc = [];
  
  manualData.sections.forEach(section => {
    toc.push({
      id: section.id,
      number: section.number,
      title: section.title,
      level: 1,
      path: `#${section.id}`
    });
    
    if (section.subsections) {
      section.subsections.forEach(subsection => {
        toc.push({
          id: subsection.id,
          number: subsection.number,
          title: subsection.title,
          level: 2,
          path: `#${subsection.id}`
        });
      });
    }
  });
  
  return toc;
}

// Function to build search index
export function buildSearchIndex() {
  const searchItems = [];
  
  manualData.sections.forEach(section => {
    // Add section
    searchItems.push({
      id: section.id,
      title: section.title,
      content: stripHtml(section.content || ''),
      type: 'section',
      number: section.number,
      path: `#${section.id}`
    });
    
    // Add subsections
    if (section.subsections) {
      section.subsections.forEach(subsection => {
        searchItems.push({
          id: subsection.id,
          title: subsection.title,
          content: stripHtml(subsection.content),
          type: 'subsection',
          number: subsection.number,
          path: `#${subsection.id}`,
          parentTitle: section.title
        });
      });
    }
  });
  
  return searchItems;
}

// Helper function to strip HTML tags
function stripHtml(html) {
  const tmp = document.createElement('div');
  tmp.innerHTML = html;
  return tmp.textContent || tmp.innerText || '';
}