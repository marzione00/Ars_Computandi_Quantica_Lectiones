window.CORSO = {
  "moduli": [
    {
      "numero": 1,
      "titolo": "Fenomeni e simulazione",
      "introduzione": "Per la pallina che parte da ferma, dimezzare il passo di Eulero riduce da 0,125 a 0,0625 metri l’errore dopo un secondo. Alla doppia fenditura la previsione riguarda invece la distribuzione degli impatti sullo schermo. Il confronto con le misure permette di distinguere la somma delle probabilità da quella delle ampiezze, che per due onde uguali in opposizione di fase si annullano.",
      "pdf": "Slide/Modulo_01/Modulo_01.pdf",
      "inglese": {
        "titolo": "Phenomena and simulation",
        "pdf": "Slide/Modulo_01/Modulo_01_en.pdf",
        "parti": [
          "Introduction",
          "Classical simulation",
          "Statistical simulation",
          "Waves and interference",
          "Single-particle interference",
          "Two-state systems",
          "Quantum computation",
          "Two qubits and joint states",
          "The environment and loss of interference",
          "Information and irreversibility",
          "The simulation project",
          "Building a quantum computer",
          "From quantum mechanics to computation"
        ],
        "lezioni": {
          "M1.01": {
            "titolo": "Making a prediction",
            "verifica": [
              "Two models put a ball at the same position at 0 s and again at 1 s. What measurement could distinguish them?",
              "Calculate the position each model predicts at an intermediate time. If their predictions differ by more than the measurement uncertainty, measure the position at that time."
            ]
          },
          "M1.02": {
            "titolo": "State, position, velocity and Euler’s method",
            "verifica": [
              "A ball starts from rest at x₀ = 1 m with constant acceleration 1 m/s². Compute its position after one explicit Euler step of 0.5 s and compare it with the exact solution.",
              "The first step uses the initial velocity, so x₁ = 1 + 0 · 0.5 = 1 m. At 0.5 s the exact position is 1 + ½ · 1 · 0.5² = 1.125 m. The error is 0.125 m. Page 38 gives the same error at a different time, 1 s, after four steps of 0.25 s."
            ]
          },
          "M1.03": {
            "titolo": "Resuming a calculation and initial uncertainty",
            "verifica": [
              "Two objects start at the same position and move with constant velocities that differ by 0.02 m/s. How far apart are they after 5 s?",
              "Their separation grows as |Δv| t, reaching 0.10 m at 5 s."
            ]
          },
          "M1.04": {
            "titolo": "Coins, molecules and outcome distributions",
            "verifica": [
              "You toss a fair coin 100 times. How many heads do you expect, and what is the standard deviation if the tosses are independent?",
              "The mean is 100 · ½ = 50. The variance is 100 · ½ · ½ = 25, so the standard deviation is 5 heads."
            ]
          },
          "M1.05": {
            "titolo": "Configurations, multiplicity and counts",
            "verifica": [
              "Three distinguishable particles independently occupy either half of a container with equal probability. What is the probability of finding exactly two on the left?",
              "Of the eight equally likely configurations, three meet the condition, one for each choice of particle on the right. The probability is 3/8."
            ]
          },
          "M1.06": {
            "titolo": "Entropy, motion reversal and mixing",
            "verifica": [
              "How does Boltzmann entropy change when the multiplicity doubles?",
              "Since S = kᵦ ln Ω, the increase is kᵦ ln(2Ω) − kᵦ ln Ω = kᵦ ln 2."
            ]
          },
          "M1.07": {
            "titolo": "Waves, oscillations and fields",
            "verifica": [
              "An oscillation has a period of 8 ms. How long does a quarter cycle last?",
              "Dividing the period by four gives 2 ms, corresponding to a phase change of π/2."
            ]
          },
          "M1.08": {
            "titolo": "Superposition and intensity",
            "verifica": [
              "At what phase difference do two coherent waves of equal amplitude cancel? Check with the slider.",
              "At 180° the waves have opposite values at every instant. The relative intensity is cos²(90°) = 0. At 90° it is 1/2."
            ]
          },
          "M1.09": {
            "titolo": "Young’s experiment",
            "verifica": [
              "In Young’s experiment, how does doubling the slit separation affect the fringe spacing?",
              "At small angles, with wavelength λ and screen distance L fixed, the spacing is λL/d. Doubling d halves the spacing."
            ]
          },
          "M1.10": {
            "titolo": "Single events in a double-slit experiment",
            "verifica": [
              "Photons reach a screen one at a time. How can you reconstruct the distribution of their positions?",
              "Divide the screen into bins, count arrivals in each bin and divide each count by the total number of events. These frequencies estimate the probabilities for the individual bins."
            ]
          },
          "M1.11": {
            "titolo": "Visibility, complex amplitudes and probabilities",
            "verifica": [
              "The maximum and minimum counts over equal time intervals are 90 and 10. What is the visibility?",
              "V = (90 − 10)/(90 + 10) = 0.80. If both measurements include the same background, estimate and subtract it to find the contrast of the signal alone."
            ]
          },
          "M1.12": {
            "titolo": "Polarization and two output ports",
            "verifica": [
              "A photon linearly polarized at 30° to H enters an ideal H/V analyzer. What are the two output probabilities?",
              "The projection onto H is cos 30°. Its squared magnitude gives 3/4, leaving a probability of 1/4 at V."
            ]
          },
          "M1.13": {
            "titolo": "The Bloch sphere and measurement bases",
            "verifica": [
              "What distribution do you obtain when measuring along z a pure state pointing along x on the Bloch sphere?",
              "The state and measurement axis make an angle of π/2. The probabilities are cos²(π/4) and sin²(π/4), both equal to 1/2."
            ]
          },
          "M1.14": {
            "titolo": "Wave plates and elliptical polarization",
            "verifica": [
              "An ideal quarter-wave plate receives equal, in-phase linear components along its axes. What polarization emerges?",
              "The relative phase delay of π/2 produces circular polarization. Its handedness depends on the slow axis and the viewing convention."
            ]
          },
          "M1.15": {
            "titolo": "An interferometer as a two-path computer",
            "verifica": [
              "A balanced interferometer always gives output A at zero relative phase. What probabilities do you expect at π/2?",
              "The ideal probabilities are cos²(φ/2) and sin²(φ/2). At φ = π/2 each output has probability 1/2."
            ]
          },
          "M1.16": {
            "titolo": "Mixtures and superpositions",
            "verifica": [
              "How can you distinguish (H + V)/√2 from an equal mixture of H and V?",
              "Measure in the diagonal basis. The pure state always gives the positive diagonal, whereas the mixture gives both diagonals with equal probability."
            ]
          },
          "M1.17": {
            "titolo": "Two qubits, joint distributions and local measurements",
            "verifica": [
              "Two independent qubits yield 0 with probabilities 0.6 and 0.3. What is the probability of reading 01 in that order?",
              "Multiply the probabilities of the required outcomes to get 0.6 · (1 − 0.3) = 0.42."
            ]
          },
          "M1.18": {
            "titolo": "Classical correlation and entanglement",
            "verifica": [
              "The state (00 + 11)/√2 and an equal mixture of 00 and 11 give the same computational basis counts. What changes if both qubits are measured in the X basis?",
              "The pure state gives only matching outcomes, ++ and −−. For the mixture each of the four pairs has probability 1/4."
            ]
          },
          "M1.19": {
            "titolo": "Which-path information in the environment",
            "verifica": [
              "In an ideal balanced interferometer the two paths leave orthogonal environmental states. How much visibility remains when we ignore the environment?",
              "The environmental states have zero inner product, so the interference term in the local probability vanishes and visibility is zero."
            ]
          },
          "M1.20": {
            "titolo": "Loss of coherence and its time scale",
            "verifica": [
              "In the model V(t) = exp(−t/τ), what fraction of the visibility remains at t = τ?",
              "The fraction is exp(−1), about 36.8% of the initial value. The time τ sets the scale for contrast decay in this model."
            ]
          },
          "M1.21": {
            "titolo": "Information, memory and irreversibility",
            "verifica": [
              "If two of four particles are on the left, does that tell you which ones they are?",
              "There are six possible pairs of distinguishable particles. Reconstructing the configuration requires their identities as well as the other state variables."
            ]
          },
          "M1.22": {
            "titolo": "Testing predictions on a finite sample",
            "verifica": [
              "A simulation runs 400 independent trials with success probability 1/2. What typical fluctuation do you expect in the number of successes?",
              "The mean count is 200 and the standard deviation is √(400 · 1/2 · 1/2) = 10. In relative frequency this amounts to 0.025."
            ]
          },
          "M1.23": {
            "titolo": "From software to devices",
            "verifica": [
              "What information turns a qubit operation into a physical control instruction?",
              "Identify the physical system, the two selected levels, the control channel and the calibration relating signal parameters to the desired transformation."
            ]
          },
          "M1.24": {
            "titolo": "Ion confinement and internal levels",
            "verifica": [
              "How does a trapped ion’s internal state differ from its motion?",
              "The internal state describes the ion levels that encode the qubit. Motion describes oscillation in the trap. An appropriate pulse can couple these degrees of freedom."
            ]
          },
          "M1.25": {
            "titolo": "Pulses, phase and ion readout",
            "verifica": [
              "A resonant pulse produces a π rotation in 20 μs. How long does a π/2 rotation take with the same amplitude and rectangular pulse shape?",
              "On resonance the angle is proportional to the pulse duration, so 10 μs suffices."
            ]
          },
          "M1.26": {
            "titolo": "Collective motion and gates between ions",
            "verifica": [
              "Why does the collective motion matter at the end of a gate between ions?",
              "If the motion retains information distinguishing the logical alternatives, it remains correlated with the qubits. Ignoring it can reduce the coherence of the logical state."
            ]
          },
          "M1.27": {
            "titolo": "Translating circuits into physical controls",
            "verifica": [
              "Must two devices running the same circuit apply the same pulses?",
              "Each platform translates the gates into its own native operations. Frequencies, durations and channels depend on the technology and its calibration."
            ]
          },
          "M1.28": {
            "titolo": "Superconducting chips and transmons",
            "verifica": [
              "Why is it useful for the 0→1 and 1→2 transition frequencies of a transmon to differ?",
              "Their separation lets a sufficiently narrowband pulse address mainly the two logical levels, limiting the population of level 2."
            ]
          },
          "M1.29": {
            "titolo": "Neutral atoms and Rydberg states",
            "verifica": [
              "Two nearby atoms are in the Rydberg blockade regime. What happens to the second excitation?",
              "The interaction shifts the energy of the doubly excited state. When this shift exceeds the linewidth of the driven transition, double excitation is strongly suppressed."
            ]
          },
          "M1.30": {
            "titolo": "Spin and electrical readout",
            "verifica": [
              "How can a charge sensor read out a spin?",
              "Arrange for electron tunneling to depend on the spin. The sensor registers the associated change in charge."
            ]
          },
          "M1.31": {
            "titolo": "Pair sources and detection",
            "verifica": [
              "Two detectors register events 3 ns apart. Do they count as a coincidence under the criterion |Δt| ≤ 2 ns?",
              "No. The time difference exceeds the threshold. A 4 ns threshold would include the same pair."
            ]
          },
          "M1.32": {
            "titolo": "Pump light, polarization and mixtures",
            "verifica": [
              "The HH and VV alternatives have equal weights. Does this establish that the source is coherent?",
              "The weights determine the H/V counts. To detect the relative phase contribution you also need a measurement in a basis that recombines H and V."
            ]
          },
          "M1.33": {
            "titolo": "Coherent pairs and measurements in two bases",
            "verifica": [
              "For (HH + VV)/√2, what is the probability that both diagonal analyzers record +?",
              "Each contribution to the amplitude is 1/(2√2). Their sum is 1/√2, whose squared magnitude is 1/2."
            ]
          },
          "M1.34": {
            "titolo": "Relative phase and coincidences",
            "verifica": [
              "When the relative phase between HH and VV changes from 0 to π, what happens to ++ coincidences in the diagonal basis?",
              "One amplitude changes sign. With equal weights and perfect overlap the amplitudes cancel, so the probability of ++ falls to zero."
            ]
          },
          "M1.35": {
            "titolo": "Crystals, parametric down-conversion and phase",
            "verifica": [
              "In parametric down-conversion a 405 nm pump photon produces two photons of equal frequency. What are their vacuum wavelengths?",
              "Energy conservation gives each photon half the pump frequency. Both vacuum wavelengths are therefore 810 nm."
            ]
          },
          "M1.36": {
            "titolo": "Delays, distinguishability and contrast",
            "verifica": [
              "Two alternatives produce pulses in disjoint time intervals. What is their temporal overlap in the ideal model?",
              "At each instant at least one amplitude vanishes. The integral of one amplitude times the complex conjugate of the other is zero."
            ]
          },
          "M1.37": {
            "titolo": "Counts, background and accidental coincidences",
            "verifica": [
              "Two independent streams produce 10,000 and 20,000 counts per second. How many accidental coincidences per second do you expect in a window of total width 10 ns?",
              "At low occupancy the rate is approximately R₁R₂Δt. This gives 10⁴ · 2 · 10⁴ · 10⁻⁸ = 2 coincidences per second."
            ]
          },
          "M1.38": {
            "titolo": "Control errors and the environment",
            "verifica": [
              "A gate consistently overrotates by 0.5° about the same axis. What is the angular error after ten consecutive applications?",
              "Rotations about the same axis add. In the absence of other errors the systematic deviation reaches 5°."
            ]
          },
          "M1.39": {
            "titolo": "Redundancy and syndromes",
            "verifica": [
              "A three-bit repetition code yields 010. If at most one bit flipped, which position is wrong?",
              "The second bit differs from both neighbors. The two parity checks locate the middle error. This model considers only bit flips."
            ]
          },
          "M1.40": {
            "titolo": "From quantum physics to the first algorithms",
            "verifica": [
              "What should you fix before comparing the cost of two algorithms?",
              "Fix the input size and specify which resource you count, such as queries to the same function. For probabilistic results also fix the minimum success probability."
            ]
          },
          "M1.41": {
            "titolo": "Recent processors and open problems",
            "verifica": [
              "Two processors have the same number of physical qubits. What else do you need to compare them on a given circuit?",
              "At a minimum, compare connectivity, native operations, gate and readout errors, coherence times and compiled circuit duration. Use the same success criterion for both."
            ]
          },
          "M1.42": {
            "titolo": "Connections, references and reading guide",
            "verifica": [
              "Which mathematical tools from the next module let you express amplitudes in a new basis?",
              "Review complex vectors, inner products, orthonormal bases and unitary matrices. The new coordinates are the inner products of the new basis vectors with the state."
            ]
          }
        },
        "introduzione": "For a ball starting from rest, halving the Euler time step reduces the position error after one second from 0.125 to 0.0625 meters. In the double-slit experiment the simulation predicts a distribution of hits on a screen. Comparing predictions with measurements distinguishes adding probabilities from adding amplitudes, which cancel for equal waves of opposite phase."
      },
      "pagine": 519,
      "edizione": "Ars Computandi Quantica",
      "lezioni": [
        {
          "id": "M1.01",
          "titolo": "La costruzione di una previsione",
          "da": 1,
          "a": 12,
          "letture": [],
          "approfondimenti": [
            "exp"
          ]
        },
        {
          "id": "M1.02",
          "titolo": "Stato, posizione, velocità e metodo di Eulero",
          "da": 13,
          "a": 45,
          "letture": [],
          "approfondimenti": []
        },
        {
          "id": "M1.03",
          "titolo": "Ripresa del calcolo e incertezza iniziale",
          "da": 46,
          "a": 53,
          "letture": [],
          "approfondimenti": [
            "prob"
          ]
        },
        {
          "id": "M1.04",
          "titolo": "Moneta, molecole e distribuzione dei risultati",
          "da": 54,
          "a": 67,
          "letture": [],
          "approfondimenti": [
            "prob",
            "chain"
          ]
        },
        {
          "id": "M1.05",
          "titolo": "Configurazioni, molteplicità e conteggi",
          "da": 68,
          "a": 83,
          "letture": [],
          "approfondimenti": [
            "prob",
            "shannon"
          ]
        },
        {
          "id": "M1.06",
          "titolo": "Entropia, inversione del moto e mescolamento",
          "da": 84,
          "a": 95,
          "letture": [],
          "approfondimenti": [
            "shannon",
            "land"
          ]
        },
        {
          "id": "M1.07",
          "titolo": "Onde, oscillazioni e campi",
          "da": 96,
          "a": 108,
          "letture": [],
          "approfondimenti": [
            "coh",
            "field"
          ]
        },
        {
          "id": "M1.08",
          "titolo": "Sovrapposizione e intensità",
          "da": 109,
          "a": 118,
          "letture": [
            "coh"
          ],
          "approfondimenti": [
            "hi",
            "qcoh"
          ]
        },
        {
          "id": "M1.09",
          "titolo": "Esperimento di Young",
          "da": 119,
          "a": 128,
          "letture": [
            "young"
          ],
          "approfondimenti": [
            "hi"
          ]
        },
        {
          "id": "M1.10",
          "titolo": "Eventi singoli e due fenditure",
          "da": 129,
          "a": 148,
          "letture": [
            "hi"
          ],
          "approfondimenti": [
            "single",
            "young"
          ]
        },
        {
          "id": "M1.11",
          "titolo": "Visibilità, ampiezze complesse e probabilità",
          "da": 149,
          "a": 168,
          "letture": [
            "hs"
          ],
          "approfondimenti": [
            "mb",
            "which"
          ]
        },
        {
          "id": "M1.12",
          "titolo": "Polarizzazione e due uscite",
          "da": 169,
          "a": 185,
          "letture": [],
          "approfondimenti": [
            "hpol",
            "bits"
          ]
        },
        {
          "id": "M1.13",
          "titolo": "Sfera di Bloch e basi di misura",
          "da": 186,
          "a": 194,
          "letture": [
            "hb",
            "gb"
          ],
          "approfondimenti": [
            "bits",
            "mstate"
          ]
        },
        {
          "id": "M1.14",
          "titolo": "Ritardatori e polarizzazione ellittica",
          "da": 195,
          "a": 225,
          "letture": [],
          "approfondimenti": [
            "phase",
            "spin"
          ]
        },
        {
          "id": "M1.15",
          "titolo": "Interferometro e calcolo a due vie",
          "da": 226,
          "a": 242,
          "letture": [
            "int",
            "mzi"
          ],
          "approfondimenti": [
            "phase"
          ]
        },
        {
          "id": "M1.16",
          "titolo": "Miscela e sovrapposizione",
          "da": 243,
          "a": 249,
          "letture": [
            "mix"
          ],
          "approfondimenti": [
            "grho"
          ]
        },
        {
          "id": "M1.17",
          "titolo": "Due qubit, distribuzioni e misure locali",
          "da": 250,
          "a": 262,
          "letture": [
            "comp",
            "mgen"
          ],
          "approfondimenti": [
            "ge",
            "mge"
          ]
        },
        {
          "id": "M1.18",
          "titolo": "Correlazione classica e stato entangled",
          "da": 263,
          "a": 280,
          "letture": [
            "he"
          ],
          "approfondimenti": [
            "red",
            "mbell"
          ]
        },
        {
          "id": "M1.19",
          "titolo": "Ambiente e informazione sul cammino",
          "da": 281,
          "a": 293,
          "letture": [
            "hdec"
          ],
          "approfondimenti": [
            "env",
            "erase"
          ]
        },
        {
          "id": "M1.20",
          "titolo": "Perdita di coerenza e scala temporale",
          "da": 294,
          "a": 303,
          "letture": [
            "damp",
            "gdec"
          ],
          "approfondimenti": [
            "hcats"
          ]
        },
        {
          "id": "M1.21",
          "titolo": "Informazione, memoria e irreversibilità",
          "da": 304,
          "a": 311,
          "letture": [],
          "approfondimenti": [
            "land",
            "hopen"
          ]
        },
        {
          "id": "M1.22",
          "titolo": "Sintesi e prove su un campione finito",
          "da": 312,
          "a": 328,
          "letture": [],
          "approfondimenti": [
            "prob",
            "chern"
          ]
        },
        {
          "id": "M1.23",
          "titolo": "Dal programma ai dispositivi",
          "da": 329,
          "a": 332,
          "letture": [
            "req"
          ],
          "approfondimenti": [
            "hlog"
          ]
        },
        {
          "id": "M1.24",
          "titolo": "Confinamento degli ioni e livelli interni",
          "da": 333,
          "a": 338,
          "letture": [
            "hion",
            "ion"
          ],
          "approfondimenti": [
            "gion"
          ]
        },
        {
          "id": "M1.25",
          "titolo": "Impulsi, fase e lettura dello ione",
          "da": 339,
          "a": 348,
          "letture": [
            "pulse"
          ],
          "approfondimenti": [
            "grabi",
            "hion"
          ]
        },
        {
          "id": "M1.26",
          "titolo": "Moto collettivo e porte fra ioni",
          "da": 349,
          "a": 354,
          "letture": [
            "haddr",
            "iongate"
          ],
          "approfondimenti": [
            "hcoll"
          ]
        },
        {
          "id": "M1.27",
          "titolo": "Traduzione del circuito in comandi fisici",
          "da": 355,
          "a": 364,
          "letture": [],
          "approfondimenti": [
            "req",
            "approx"
          ]
        },
        {
          "id": "M1.28",
          "titolo": "Chip superconduttori e transmon",
          "da": 365,
          "a": 374,
          "letture": [],
          "approfondimenti": [
            "devices",
            "osc"
          ]
        },
        {
          "id": "M1.29",
          "titolo": "Atomi neutri e stati di Rydberg",
          "da": 375,
          "a": 378,
          "letture": [],
          "approfondimenti": [
            "ryd"
          ]
        },
        {
          "id": "M1.30",
          "titolo": "Spin e lettura elettrica",
          "da": 379,
          "a": 380,
          "letture": [],
          "approfondimenti": [
            "spin",
            "devices"
          ]
        },
        {
          "id": "M1.31",
          "titolo": "Sorgente di coppie e rivelazione",
          "da": 381,
          "a": 388,
          "letture": [
            "down"
          ],
          "approfondimenti": [
            "rate",
            "opt"
          ]
        },
        {
          "id": "M1.32",
          "titolo": "Pompa, polarizzazione e miscela",
          "da": 389,
          "a": 400,
          "letture": [],
          "approfondimenti": [
            "hpol",
            "down"
          ]
        },
        {
          "id": "M1.33",
          "titolo": "Coppie coerenti e misura in due basi",
          "da": 401,
          "a": 424,
          "letture": [
            "hpol"
          ],
          "approfondimenti": [
            "gbell",
            "mbell"
          ]
        },
        {
          "id": "M1.34",
          "titolo": "Fase relativa e coincidenze",
          "da": 425,
          "a": 434,
          "letture": [],
          "approfondimenti": [
            "hbell",
            "rate"
          ]
        },
        {
          "id": "M1.35",
          "titolo": "Cristalli, conversione parametrica e fase",
          "da": 435,
          "a": 454,
          "letture": [
            "down",
            "nonlin"
          ],
          "approfondimenti": [
            "opt"
          ]
        },
        {
          "id": "M1.36",
          "titolo": "Ritardi, distinguibilità e contrasto",
          "da": 455,
          "a": 474,
          "letture": [],
          "approfondimenti": [
            "which",
            "hom"
          ]
        },
        {
          "id": "M1.37",
          "titolo": "Conteggi, fondo e coincidenze accidentali",
          "da": 475,
          "a": 480,
          "letture": [],
          "approfondimenti": [
            "rate",
            "poiss"
          ]
        },
        {
          "id": "M1.38",
          "titolo": "Errori di controllo e ambiente",
          "da": 481,
          "a": 484,
          "letture": [],
          "approfondimenti": [
            "merr",
            "flip"
          ]
        },
        {
          "id": "M1.39",
          "titolo": "Ridondanza e sindrome",
          "da": 485,
          "a": 494,
          "letture": [
            "three",
            "mthree"
          ],
          "approfondimenti": [
            "msyn"
          ]
        },
        {
          "id": "M1.40",
          "titolo": "Dalla fisica quantistica ai primi algoritmi",
          "da": 495,
          "a": 508,
          "letture": [
            "hist",
            "intro"
          ],
          "approfondimenti": [
            "gl"
          ]
        },
        {
          "id": "M1.41",
          "titolo": "Processori recenti e questioni aperte",
          "da": 509,
          "a": 512,
          "letture": [],
          "approfondimenti": [
            "req"
          ]
        },
        {
          "id": "M1.42",
          "titolo": "Raccordi, bibliografia e istruzioni di lettura",
          "da": 513,
          "a": 519,
          "letture": [],
          "approfondimenti": [
            "alg"
          ]
        }
      ],
      "parti": [
        {
          "inizio": 1,
          "titolo": "Introduzione"
        },
        {
          "inizio": 13,
          "titolo": "La simulazione classica"
        },
        {
          "inizio": 54,
          "titolo": "La simulazione statistica"
        },
        {
          "inizio": 96,
          "titolo": "Onde e interferenza"
        },
        {
          "inizio": 129,
          "titolo": "Interferenza di particelle singole"
        },
        {
          "inizio": 169,
          "titolo": "Stati a due alternative"
        },
        {
          "inizio": 226,
          "titolo": "Il calcolo quantistico"
        },
        {
          "inizio": 250,
          "titolo": "Due qubit e stati congiunti"
        },
        {
          "inizio": 281,
          "titolo": "Ambiente e perdita di interferenza"
        },
        {
          "inizio": 304,
          "titolo": "Informazione e irreversibilità"
        },
        {
          "inizio": 312,
          "titolo": "Il progetto di simulazione"
        },
        {
          "inizio": 329,
          "titolo": "Realizzazione fisica di un computer quantistico"
        },
        {
          "inizio": 495,
          "titolo": "Dalla meccanica quantistica al calcolo"
        }
      ],
      "titoli": [
        "Simulare il mondo",
        "Due leggi del moto compatibili con le misure",
        "Dallo stato iniziale alla previsione",
        "Calcolo manuale e simulazione numerica",
        "La posizione e la velocità nel programma",
        "Lo scarto tra misura e previsione",
        "I dati che descrivono il sistema",
        "Il passo di calcolo e la durata del moto",
        "L’incertezza sulla posizione iniziale",
        "Uno scarto che cresce nel tempo",
        "Indice del modulo",
        "Due partenze dalla stessa posizione",
        "La simulazione classica",
        "La posizione in un singolo fotogramma",
        "Tre moti compatibili con il fotogramma",
        "I dati necessari per prevedere la posizione",
        "Lo stato della particella a tre istanti",
        "La velocità media da due fotogrammi",
        "Lo stato corrente in memoria",
        "Lo stato corrente e la traiettoria",
        "Due velocità opposte",
        "La velocità media della pallina",
        "Il calcolo della posizione a partire dalla velocità",
        "Le posizioni dopo mezzo secondo",
        "Esercizio sul moto uniforme",
        "La variazione della velocità",
        "Un passo di Eulero per posizione e velocità",
        "Eulero, passo 1 di quattro",
        "Eulero, passo 2 di quattro",
        "Eulero, passo 3 di quattro",
        "Eulero, passo 4 di quattro",
        "La soluzione esatta attraverso l’area",
        "Otto passi, aggiornamenti 1 e 2",
        "Otto passi, aggiornamenti 3 e 4",
        "Otto passi, aggiornamenti 5 e 6",
        "Otto passi, aggiornamenti 7 e 8",
        "Confrontare i due passi allo stesso istante",
        "Integrazione numerica della dinamica",
        "Risoluzione temporale della traiettoria",
        "Esempio: due aggiornamenti di mezzo secondo",
        "Esprimere la posizione dopo n intervalli",
        "Calcolare la somma degli indici degli intervalli",
        "La legge dell’errore nel caso ad accelerazione costante",
        "Verificare l’approssimazione numerica",
        "Ripetere il calcolo, ripetere l’esperimento",
        "Salvare lo stato e riprendere il calcolo",
        "Determinismo e limiti pratici della previsione",
        "La sensibilità ai dati iniziali",
        "Precisione numerica e orizzonte predittivo",
        "L’incertezza iniziale e le traiettorie compatibili",
        "Propagazione dell’incertezza iniziale",
        "Insieme di condizioni iniziali",
        "Distribuzione classica degli stati iniziali",
        "La simulazione statistica",
        "Le frequenze di un esperimento",
        "Il modello probabilistico del lancio di una moneta",
        "Ripetere una sequenza di eventi simulati",
        "Il resto determina lo stato successivo",
        "Completare i cinque aggiornamenti del generatore",
        "Un modello per la distribuzione delle particelle",
        "Costo della descrizione molecolare",
        "Livello di descrizione e grandezze osservate",
        "Preparazione di un gas lontano dall’equilibrio · 1/3",
        "Preparazione di un gas lontano dall’equilibrio · 2/3",
        "Preparazione di un gas lontano dall’equilibrio · 3/3",
        "Dinamica reversibile ed espansione del gas",
        "Microstato e macrostato in un modello binario",
        "La rappresentazione binaria delle configurazioni · 1/3",
        "La rappresentazione binaria delle configurazioni · 2/3",
        "La rappresentazione binaria delle configurazioni · 3/3",
        "Contare le assegnazioni di otto particelle",
        "Costruire il conteggio 70",
        "Completare e normalizzare la distribuzione",
        "Assegnazioni equiprobabili e conteggi",
        "Molteplicità dei macrostati",
        "Le configurazioni formano un grafo",
        "Distribuzione della molteplicità",
        "Le ripartizioni equilibrate sono più numerose",
        "Aggiornamento casuale dei conteggi",
        "Dalle stringhe al grafo dei conteggi",
        "Un passo del modello con scelte casuali",
        "Equilibrio e configurazioni tipiche",
        "Fluttuazioni e tempi di ritorno",
        "Combinare le possibilità di due sistemi",
        "Il logaritmo trasforma i prodotti in somme",
        "Derivare la proprietà additiva del logaritmo",
        "Entropia ed equilibrio",
        "Inversione delle velocità nel modello ideale",
        "Precisione dell’inversione delle velocità",
        "Le condizioni necessarie al ritorno",
        "Mescolamento e risoluzione finita",
        "Ritorno spontaneo e durata della simulazione",
        "Descrivere il gas con una griglia",
        "Microstato, insieme e distribuzione",
        "Valori definiti e incertezza classica",
        "Onde e interferenza",
        "Due onde nella stessa regione",
        "Il campo elettrico e la forza su una carica",
        "Il campo oscillante della luce",
        "Lo stato di un’onda",
        "Un punto dell’onda, due dati iniziali",
        "Ampiezza e fase di un’onda",
        "L’intensità misura l’energia trasportata",
        "Ricavare la media del quadrato su un periodo",
        "Dall’oscillazione alla media del quadrato",
        "Discretizzazione spaziale del campo",
        "Stesse intensità, ritardi diversi",
        "La fase come variabile dello stato ondulatorio",
        "Sovrapposizione di due onde · 1/3",
        "Sovrapposizione di due onde · 2/3",
        "Sovrapposizione di due onde · 3/3",
        "Interferenza costruttiva e distruttiva",
        "Dal rinforzo alla cancellazione · 1/2",
        "Dal rinforzo alla cancellazione · 2/2",
        "Sommare due contributi armonici di uguale ampiezza",
        "Dalla risultante al rapporto delle intensità",
        "Esempio: tre valori della differenza di fase",
        "Controllo della fase relativa",
        "La fase determina il risultato della sovrapposizione",
        "Fase relativa e distribuzione dell’intensità",
        "Interferenza di Young · 1/2",
        "Interferenza di Young · 2/2",
        "Differenza di cammino e sfasamento",
        "Massimi e minimi della figura di interferenza",
        "Dal campo ondulatorio all’intensità",
        "Il profilo prodotto da una sola apertura",
        "Interferometro a due cammini",
        "Simulazione dell’interferometro",
        "Interferenza di particelle singole",
        "Una particella alla volta",
        "Eventi localizzati e distribuzione statistica",
        "Apparato a due fenditure con emissione singola",
        "Ipotesi dei cammini indipendenti",
        "Predizione del modello classico dei cammini",
        "Accumulo degli eventi sullo schermo · 1/4",
        "Accumulo degli eventi sullo schermo · 2/4",
        "Accumulo degli eventi sullo schermo · 3/4",
        "Accumulo degli eventi sullo schermo · 4/4",
        "Dagli eventi alla distribuzione",
        "L’apertura della seconda fenditura · 1/2",
        "L’apertura della seconda fenditura · 2/2",
        "Il confronto fra una e due fenditure",
        "Confronto fra modelli di interferenza",
        "Numero di eventi e ipotesi del modello",
        "Test dell’ipotesi dei cammini indipendenti",
        "L’apparato determina la distribuzione",
        "Rivelazione del cammino · 1/2",
        "Rivelazione del cammino · 2/2",
        "Distinguibilità del cammino e visibilità",
        "Dalla probabilità alle ampiezze",
        "Le ampiezze rappresentate con frecce",
        "Una fase si legge dalle coordinate",
        "Quattro posizioni lungo lo stesso ciclo",
        "Scrivere la fase con un numero complesso",
        "Sommare le componenti delle ampiezze",
        "Ampiezze quantistiche nello stato simulato",
        "Rinforzo e cancellazione delle ampiezze",
        "Il peso di una regione dello schermo",
        "Le fasi determinano i minimi delle frange",
        "Dalle frecce ai pesi degli impatti",
        "Le quattro probabilità dello schermo",
        "Normalizzare anche tutte le ampiezze",
        "Verificare le quattro ampiezze normalizzate",
        "Normalizzare i pesi delle regioni raccolte",
        "Dalle probabilità ai primi eventi",
        "Distribuzioni classiche e ampiezze quantistiche",
        "Validazione della rappresentazione mediante ampiezze",
        "Cammini distinguibili: addizione delle probabilità",
        "Stati a due alternative",
        "Preparazioni e misure con due esiti",
        "Un’onda avanza, la corda oscilla · 1/3",
        "Un’onda avanza, la corda oscilla · 2/3",
        "Un’onda avanza, la corda oscilla · 3/3",
        "Le direzioni di oscillazione della corda · 1/3",
        "Le direzioni di oscillazione della corda · 2/3",
        "Le direzioni di oscillazione della corda · 3/3",
        "L’oscillazione del campo elettrico",
        "Preparare una polarizzazione · 1/2",
        "Preparare una polarizzazione · 2/2",
        "Ruotare un secondo polarizzatore",
        "Raccogliere la luce in due uscite",
        "Un pacchetto di luce alla volta",
        "Rivelazione e frequenze nei due canali · 1/3",
        "Rivelazione e frequenze nei due canali · 2/3",
        "Rivelazione e frequenze nei due canali · 3/3",
        "Due esiti, molte preparazioni",
        "La rappresentazione geometrica delle preparazioni",
        "Ricavare i pesi da una coordinata",
        "La sfera di Bloch: i due poli",
        "Fra i poli: le probabilità di A e B",
        "Punti diversi sull’equatore",
        "Le polarizzazioni sulla sfera di Bloch",
        "Una polarizzazione, due componenti",
        "Dal punto sulla sfera agli esiti H e V",
        "Il campo elettrico in un punto",
        "Dalle componenti alla direzione del campo",
        "Polarizzatori e lamine",
        "Le due direzioni della lamina",
        "Il ritardo fra le componenti",
        "Un quarto di ciclo e mezzo ciclo",
        "Mezzo ciclo modifica il segno relativo",
        "La risultante segue una nuova diagonale",
        "Mezzo ciclo cambia la polarizzazione",
        "Una polarizzazione lungo un asse della lamina",
        "Descrivere l’operazione prima del componente",
        "Ricombinare le due ampiezze uguali",
        "La ricombinazione mediante una lamina",
        "L’orientazione della lamina",
        "Scomporre H lungo gli assi della lamina",
        "Da H alla polarizzazione a +45° ",
        "Ruotare la lamina mantenendo fisso l’ingresso",
        "Le probabilità dopo la lamina",
        "Due preparazioni con le stesse frequenze",
        "Da +45° alla polarizzazione H",
        "La stessa lamina porta -45° in V",
        "Un quarto di ciclo fra le componenti",
        "Somma delle componenti sfasate",
        "La risultante cambia direzione",
        "Preparare una polarizzazione circolare",
        "Due rappresentazioni della stessa luce",
        "I due versi della polarizzazione circolare",
        "Un altro quarto di ciclo restituisce una retta",
        "La mezz’onda con una polarizzazione circolare",
        "La luce e le altre realizzazioni del qubit",
        "Effetto della base di misura a parità di stato",
        "Il calcolo quantistico",
        "Distinguere due operazioni · 1/2",
        "Distinguere due operazioni · 2/2",
        "La scelta del momento della misura",
        "La sequenza completa: fase invariata",
        "La sequenza completa: mezzo ciclo in più",
        "Un quarto di ciclo nella sequenza",
        "La lettura dopo un quarto di ciclo",
        "La lettura prima della seconda lamina",
        "Due quarti d’onda: l’analisi finale",
        "Compensare il ritardo",
        "La lettura dopo la compensazione",
        "Prima orientare, poi cambiare la fase",
        "Prima cambiare la fase, poi orientare",
        "L’ordine delle lamine e il risultato",
        "Quattro ritardi nello stesso apparato",
        "Variare il ritardo con continuità",
        "Due sorgenti con preparazioni differenti",
        "La lettura diretta delle due sorgenti",
        "Analizzare la preparazione circolare",
        "Analizzare la scelta casuale H/V",
        "Una misura per ogni esecuzione",
        "Interferenza e progetto del calcolo",
        "Dall’operazione fisica al passo del programma",
        "Due qubit e stati congiunti",
        "Due qubit nello stesso esperimento",
        "Due qubit preparati indipendentemente",
        "Un’interazione può creare una relazione fra i due sistemi",
        "Statistiche da preparazioni ripetute · 1/4",
        "Statistiche da preparazioni ripetute · 2/4",
        "Statistiche da preparazioni ripetute · 3/4",
        "Statistiche da preparazioni ripetute · 4/4",
        "Dalle coppie alle frequenze individuali",
        "Stessi conteggi, associazioni diverse",
        "Stessi conteggi individuali, coppie diverse",
        "Correlazione perfetta nella lettura scelta",
        "Anticorrelazione perfetta",
        "Correlazioni e preparazione della coppia",
        "Scelta casuale e sovrapposizione",
        "Una seconda misura distingue le sorgenti",
        "Le ampiezze della coppia dopo la trasformazione",
        "Esplicitare i fattori della ricombinazione",
        "Preparazione coerente: gli esiti AA e AB",
        "Preparazione coerente: gli esiti BA e BB",
        "Scelta casuale: trasformare la preparazione AA",
        "Scelta casuale: trasformare la preparazione BB",
        "Mediare le quattro probabilità della scelta casuale",
        "La composizione di due preparazioni indipendenti",
        "Lo stato congiunto della coppia AA/BB",
        "Entanglement",
        "Guardare un sistema alla volta",
        "Correlazioni e comunicazione",
        "Il numero di ampiezze di un registro",
        "La struttura dello stato può ridurre i dati",
        "Simulatore classico e dispositivo quantistico",
        "Ambiente e perdita di interferenza",
        "Un qubit a contatto con l’ambiente",
        "Tracce uguali nell’ambiente",
        "Le due tracce ambientali",
        "Il prodotto interno delle tracce ambientali",
        "I contributi ambientali alla ricombinazione",
        "L’uscita A con entrambe le alternative ambientali",
        "Le probabilità congiunte e locali: uscita A",
        "L’uscita B con entrambe le alternative ambientali",
        "Le probabilità congiunte e locali: uscita B",
        "La coordinata locale ricavata dalle probabilità",
        "Tracce in parte diverse",
        "Tracce distinguibili e decoerenza",
        "Descrizione completa e osservazioni sul qubit",
        "Contrasto delle frange e interazione fisica",
        "Le tracce nell’ambiente e la visibilità delle frange",
        "Recupero dell’interferenza",
        "Confrontare due interventi sull’ambiente · 1/2",
        "Confrontare due interventi sull’ambiente · 2/2",
        "Un ambiente esteso",
        "La scala temporale della perdita di contrasto",
        "Proteggere e controllare il registro",
        "Il sistema e l’ambiente nella simulazione",
        "Informazione e irreversibilità",
        "Le condizioni del ritorno",
        "Le informazioni conservate in un archivio",
        "Confronto fra le informazioni escluse",
        "Ricostruire da un dato aggregato",
        "Riprendere il calcolo e invertire l’apparato",
        "Dati, calcolo e controllo del ritorno",
        "Espansione del gas e perdita di interferenza",
        "Il progetto di simulazione",
        "Una simulazione da costruire",
        "Rappresentazioni dei sistemi classici",
        "Rappresentazioni dei sistemi quantistici",
        "Procedure numeriche e sperimentali",
        "Due preparazioni da distinguere",
        "Confronto delle due sorgenti",
        "Quattro controlli prima del campionamento",
        "Media e dispersione di una distribuzione",
        "La variabilità di una singola prova",
        "Quattrocento prove indipendenti",
        "Espandere la varianza del conteggio",
        "Calcolare la varianza e la deviazione standard",
        "Confrontare il campione con la dispersione prevista",
        "Fluttuazioni statistiche in un campione finito",
        "Dal modello al dispositivo fisico",
        "Dai comandi al dispositivo",
        "Realizzazione fisica di un computer quantistico",
        "Dall’apparato ottico a una macchina programmabile",
        "Dal programma ai segnali fisici",
        "Le funzioni da realizzare",
        "Dall’atomo neutro allo ione",
        "Scegliere due stati interni dello ione",
        "Due stati interni dello stesso atomo",
        "Dal comando elettrico alla forza sullo ione",
        "Trattenere lo ione e controllarne il moto",
        "Preparare lo stesso stato iniziale",
        "Una differenza di energia seleziona una frequenza",
        "Scegliere un impulso che agisce sui due stati",
        "La trasformazione continua finché agisce l’impulso",
        "Cambiare la durata dell’impulso",
        "Anche la fase del comando è un dato fisico",
        "Una sequenza di impulsi realizza l’interferenza",
        "La misura rende distinguibili i due stati",
        "Dal conteggio al bit registrato",
        "Ripetere la sequenza e stimare le probabilità",
        "Due ioni condividono il moto nella trappola",
        "Uno stato interno può modificare il moto",
        "Il moto funziona da tramite fra due qubit",
        "Usare il moto per una trasformazione della coppia · 1/3",
        "Usare il moto per una trasformazione della coppia · 2/3",
        "Usare il moto per una trasformazione della coppia · 3/3",
        "Preparare uno stato congiunto già incontrato",
        "Una procedura diventa una cronologia di segnali · 1/4",
        "Una procedura diventa una cronologia di segnali · 2/4",
        "Una procedura diventa una cronologia di segnali · 3/4",
        "Una procedura diventa una cronologia di segnali · 4/4",
        "Il circuito astratto incontra i collegamenti reali · 1/2",
        "Il circuito astratto incontra i collegamenti reali · 2/2",
        "Riscrivere la sequenza per la macchina · 1/3",
        "Riscrivere la sequenza per la macchina · 2/3",
        "Riscrivere la sequenza per la macchina · 3/3",
        "Un circuito può conservare e scambiare energia",
        "Un circuito quantistico su chip: l’oscillatore di partenza",
        "Il ruolo della giunzione Josephson",
        "Il qubit costruito su un chip",
        "Scegliere due livelli fra quelli del circuito",
        "Controllare il circuito con le microonde",
        "Il risonatore di lettura",
        "Scegliere una frequenza per distinguere A e B",
        "Leggere lo stato attraverso una risposta elettrica",
        "Realizzare una porta fra due circuiti",
        "Il chip e le condizioni che ne permettono il controllo",
        "Atomi neutri trattenuti dalla luce",
        "Gli stati di Rydberg",
        "Attivare un’interazione fra atomi neutri",
        "Confinare un elettrone in un semiconduttore",
        "Usare lo spin come due stati del qubit",
        "Trasformare lo spin in un segnale elettrico",
        "Fotoni: ritrovare interferometri e rivelatori",
        "Una sorgente da costruire",
        "Una conversione produce una coppia",
        "Raccogliere sempre le stesse uscite",
        "Dal fotone al segnale registrato",
        "Associare due segnali: la coincidenza",
        "Dai segnali al registro delle coppie",
        "Aggiungere la lettura della polarizzazione",
        "Un separatore, due esiti",
        "Registrare due esiti di polarizzazione · 1/2",
        "Registrare due esiti di polarizzazione · 2/2",
        "Aggiungere il secondo cristallo",
        "Prima prova: la pompa in V",
        "Dalle coppie HH alla tabella",
        "Seconda prova: la pompa in H",
        "Dalle coppie VV alla tabella",
        "Scegliere la preparazione con un bit casuale",
        "Il registro della scelta casuale",
        "Combinare le previsioni dei due riferimenti",
        "Coppie concordi da una scelta comune",
        "Mantenere la pompa a 45°",
        "Due componenti della stessa pompa · 1/2",
        "Due componenti della stessa pompa · 2/2",
        "Seguire i due contributi alla conversione · 1/2",
        "Seguire i due contributi alla conversione · 2/2",
        "Le condizioni della raccolta ideale",
        "La fase della pompa entra nella coppia · 1/2",
        "La fase della pompa entra nella coppia · 2/2",
        "La prima lettura: H e V",
        "La tabella H/V lascia aperte due descrizioni",
        "Leggere le diagonali con la lamina",
        "La stessa analisi nei due percorsi",
        "Le ampiezze della lettura diagonale",
        "La lettura diagonale di una coppia HH",
        "La lettura diagonale di una coppia VV",
        "La previsione della scelta casuale",
        "Somma dei contributi per l’esito ++ · 1/2",
        "Somma dei contributi per l’esito ++ · 2/2",
        "Cancellazione dei contributi per l’esito +- · 1/2",
        "Cancellazione dei contributi per l’esito +- · 2/2",
        "Completare la previsione della coppia",
        "Confrontare le due preparazioni",
        "Dalla previsione al registro delle coincidenze",
        "Lo stato entangled come sintesi del percorso",
        "Modificare la fase su un solo percorso · 1/2",
        "Modificare la fase su un solo percorso · 2/2",
        "Con la fase opposta cambiano le coppie",
        "La fase cambia le correlazioni",
        "Seguire la fase da pompa a coincidenze · 1/2",
        "Seguire la fase da pompa a coincidenze · 2/2",
        "La distinzione fra i due modelli nella base diagonale",
        "Regolare il peso con la lamina della pompa",
        "Calcolare i pesi delle tre regolazioni della pompa",
        "Una lamina locale trasforma la coppia",
        "Dalla lamina al cristallo anisotropo",
        "L’asse ottico organizza la propagazione",
        "Lo stesso spessore può produrre un ritardo relativo",
        "Anisotropia e non linearità sono proprietà diverse",
        "Ritornare alle condizioni della sorgente",
        "Il campo agisce sulle cariche del materiale · 1/2",
        "Il campo agisce sulle cariche del materiale · 2/2",
        "La risposta non lineare del mezzo",
        "Dal termine non lineare all’interazione fra campi",
        "Frequenza, lunghezza d’onda ed energia",
        "Ricavare 810 nm dalla pompa a 405 nm",
        "L’energia della pompa si ripartisce nella coppia",
        "La stessa coppia riceve contributi da regioni diverse · 1/2",
        "La stessa coppia riceve contributi da regioni diverse · 2/2",
        "Il contributo della propagazione alla fase",
        "Accordo di fase: i contributi si accumulano",
        "Cancellazione dei contributi in assenza di accordo di fase",
        "Ruotare il cristallo cambia le condizioni di propagazione",
        "Due problemi di fase, con ruoli differenti",
        "Le due origini devono alimentare la stessa raccolta · 1/2",
        "Le due origini devono alimentare la stessa raccolta · 2/2",
        "Seguire le alternative rispetto a un impulso di pompa",
        "I due contributi attraversano tratti differenti",
        "La polarizzazione si correla con il tempo di uscita",
        "Tempo della coppia e finestra delle coincidenze",
        "Confrontare le ampiezze nei medesimi tempi",
        "Dai contributi temporali alla probabilità · 1/2",
        "Dai contributi temporali alla probabilità · 2/2",
        "La sovrapposizione determina le quattro probabilità",
        "Inserire il compensatore prima della conversione",
        "Ritardare la componente che alimenta HH",
        "Seguire il ritardo fino alle due uscite · 1/2",
        "Seguire il ritardo fino alle due uscite · 2/2",
        "Calcolare la sovrapposizione dei profili a campana",
        "Sostituire separazione e larghezza nel modello gaussiano",
        "Calcolare gli estremi della scansione di fase",
        "Ricavare il contrasto dagli estremi",
        "La scansione di fase verifica il recupero del contrasto",
        "Un compensatore corregge una differenza specifica",
        "Separare le regolazioni durante le prove",
        "La coppia è un esito possibile della sorgente",
        "Produzione e rivelazione hanno efficienze distinte",
        "Stimare il fondo nelle associazioni temporali",
        "Due coppie possono confondere le associazioni",
        "Dalla sorgente al numero medio di coincidenze",
        "Calibrare la durata dell’impulso",
        "Un errore nel comando cambia la previsione",
        "Svolgere il calcolo per una durata maggiore del 10%",
        "Limitare l’azione dell’ambiente",
        "Tre realizzazioni della lettura",
        "Prima analogia: ripetere l’informazione",
        "Distribuire l’informazione in uno stato congiunto",
        "Misurare le relazioni della codifica",
        "Un errore agisce su entrambi i contributi",
        "La sindrome: cercare relazioni violate · 1/3",
        "La sindrome: cercare relazioni violate · 2/3",
        "La sindrome: cercare relazioni violate · 3/3",
        "Correggere l’errore conservando le ampiezze",
        "Dai controlli collettivi alla correzione",
        "Un errore che questi controlli lasciano invisibile",
        "Dalla meccanica quantistica al calcolo",
        "1900: Planck e la radiazione termica",
        "1905: Einstein e gli scambi di energia della luce",
        "1913: Bohr e gli spettri atomici",
        "1924: le onde di materia",
        "1925–1926: una nuova meccanica",
        "1935: la descrizione dei sistemi correlati",
        "Da Bell alle verifiche sperimentali",
        "1980–1982: il calcolo diventa un problema fisico",
        "1985: un computer quantistico universale",
        "1994–1996: algoritmi per problemi precisi",
        "Una ricerca minima: segnare una fra quattro alternative",
        "Dalla differenza di fase alla soluzione",
        "1995–1996: proteggere l’informazione quantistica",
        "Dai primi controlli ai processori programmabili",
        "2023–2026: dal qubit codificato al calcolo",
        "Dai risultati citati alle domande aperte",
        "Esperimenti, modelli e macchine: il percorso",
        "Dalle preparazioni alle operazioni matematiche",
        "Fonti su modelli classici, onde e termodinamica",
        "Fonti su ottica quantistica e informazione",
        "Provenienza delle figure e dei campioni",
        "Dalla previsione alla verifica del modello",
        "Leggere queste slide",
        "Percorso principale e approfondimenti"
      ]
    },
    {
      "numero": 2,
      "titolo": "Fondamenti matematici",
      "introduzione": "Se le ampiezze della polarizzazione orizzontale e verticale sono 0,6 e 0,8i, le probabilità dei due esiti valgono 0,36 e 0,64. Per prevedere le frequenze che si osserveranno ruotando l’apparato occorre esprimere lo stesso vettore nella nuova base. Le matrici descrivono questa trasformazione e permettono di calcolare lo stato che si ottiene dopo la misura.",
      "pdf": "Slide/Modulo_02/Modulo_02.pdf",
      "inglese": {
        "titolo": "Mathematical foundations",
        "pdf": "Slide/Modulo_02/Modulo_02_en.pdf",
        "parti": [
          "Introduction",
          "Vectors and transformations",
          "Probability and data",
          "States and measurement"
        ],
        "lezioni": {
          "M2.01": {
            "titolo": "Prerequisites and module structure",
            "verifica": [
              "Is a vector with amplitudes 0.6 and 0.8i normalized? What is the probability of the second outcome?",
              "The squared magnitudes are 0.36 and 0.64. They sum to 1, so the vector is normalized and the second outcome has probability 0.64."
            ]
          },
          "M2.02": {
            "titolo": "Complex numbers and polar form",
            "verifica": [
              "Write z = 1 − i√3 in polar form and calculate z³.",
              "The modulus is √(1 + 3) = 2. In the fourth quadrant the argument is −π/3, so z = 2 exp(−iπ/3). Cubing gives modulus 8 and argument −π, hence z³ = −8."
            ]
          },
          "M2.03": {
            "titolo": "Vectors, bases and coordinates",
            "verifica": [
              "Find the coordinates of v = (2, 1) in the orthonormal basis b₊ = (1, 1)/√2, b₋ = (1, −1)/√2.",
              "The inner products with b₊ and b₋ are 3/√2 and 1/√2 respectively. Reconstructing v gives (3/2, 3/2) + (1/2, −1/2) = (2, 1)."
            ]
          },
          "M2.04": {
            "titolo": "Inner products and orthogonality",
            "verifica": [
              "Compute ⟨v,v⟩ for v = (1, i). What mistake would give zero?",
              "Conjugating the first vector gives the row (1, −i), so the result is 1 + (−i)i = 2. Taking the transpose alone would give 1 + i² = 0."
            ]
          },
          "M2.05": {
            "titolo": "Matrices and linear transformations",
            "verifica": [
              "A linear map T sends e₁ to (1, 2) and e₂ to (−1, 3). Find T(2, −1).",
              "The images of the basis vectors form the matrix columns. Thus 2T(e₁) − T(e₂) = (2, 4) − (−1, 3) = (3, 1)."
            ]
          },
          "M2.06": {
            "titolo": "Adjoints, Hermitian matrices and unitaries",
            "verifica": [
              "Is U = diag(1, i) Hermitian? Is it unitary?",
              "Its adjoint U† = diag(1, −i) differs from U, so U is not Hermitian. Since (−i)i = 1, U†U is the identity and U is unitary."
            ]
          },
          "M2.07": {
            "titolo": "Eigenvalues and eigenvectors",
            "verifica": [
              "Find the eigenvalues of the matrix with rows (3, 1+i) and (1−i, 2). Check their sum.",
              "The determinant of A − λI is (3 − λ)(2 − λ) − 2 = (λ − 1)(λ − 4). The eigenvalues sum to 1 + 4 = 5, the trace."
            ]
          },
          "M2.08": {
            "titolo": "Diagonalization and the spectrum",
            "verifica": [
              "Let A = 4P + Q, where P and Q are mutually orthogonal projectors and P + Q = I. Find A³ without multiplying three matrices.",
              "The cross terms vanish because PQ = QP = 0. Positive integer powers of a projector equal the projector, so A³ = 64P + Q."
            ]
          },
          "M2.09": {
            "titolo": "Changes of basis and commutators",
            "verifica": [
              "If X swaps e₁ and e₂ and Z = diag(1, −1), find [X,Z]e₁.",
              "Applying Z then X gives e₂. Applying X then Z gives −e₂. The difference XZe₁ − ZXe₁ is 2e₂, so the operators do not commute."
            ]
          },
          "M2.10": {
            "titolo": "Null space, range and rank",
            "verifica": [
              "Find the rank and nullity of T(x,y,z) = (x+y, 2x+2y).",
              "The image is the line spanned by (1, 2), giving rank 1. The kernel consists of all (t, −t, s) and has dimension 2. The dimensions sum to 3."
            ]
          },
          "M2.11": {
            "titolo": "Tensor products",
            "verifica": [
              "Compute (1, i) ⊗ (2, −1) in the order 00, 01, 10, 11. Which coefficient belongs to 10?",
              "The blocks 1 · (2, −1) and i · (2, −1) give (2, −1, 2i, −i). For 10 multiply the second entry of the first factor by the first of the second to get 2i."
            ]
          },
          "M2.12": {
            "titolo": "Matrix functions and time evolution",
            "verifica": [
              "If X² = I, what matrix is exp(−iπX/2)?",
              "In the exponential series even powers give I and odd powers give X. Thus exp(−itX) = cos(t)I − i sin(t)X. At t = π/2 this reduces to −iX."
            ]
          },
          "M2.13": {
            "titolo": "A worked problem in linear algebra",
            "verifica": [
              "M has rows (1, −2i) and (2i, 1). Verify that (1, i) is an eigenvector and find the other eigenvalue.",
              "M(1, i)ᵀ = (1 + 2, 2i + i)ᵀ = 3(1, i)ᵀ. The trace is 2, so the other eigenvalue is 2 − 3 = −1."
            ]
          },
          "M2.14": {
            "titolo": "Outcomes, events and random variables",
            "verifica": [
              "Roll a fair die. What is the probability of an even number or a number greater than 4?",
              "The events are {2, 4, 6} and {5, 6}. The union contains four outcomes because 6 occurs in both. The probability is 4/6 = 2/3."
            ]
          },
          "M2.15": {
            "titolo": "Expectation, variance and spread",
            "verifica": [
              "X equals 2 with probability 1/4 and 0 otherwise. Find its mean and variance.",
              "The mean is 2/4 = 1/2 and the second moment is 4/4 = 1. Subtracting the squared mean gives Var(X) = 1 − 1/4 = 3/4."
            ]
          },
          "M2.16": {
            "titolo": "The binomial distribution and repeated trials",
            "verifica": [
              "Each of four independent trials succeeds with probability 1/3. How likely are exactly two successes?",
              "There are six choices of positions for the successes. Each sequence has probability (1/3)²(2/3)² = 4/81, so P(K = 2) = 24/81 = 8/27."
            ]
          },
          "M2.17": {
            "titolo": "Relative frequencies and sampling precision",
            "verifica": [
              "You observe 216 successes in 400 independent Bernoulli trials. Find the relative frequency and estimate its standard error.",
              "The frequency is f = 216/400 = 0.54. The estimated standard error is √[f(1 − f)/400] ≈ 0.025. At fixed f, halving it requires four times as many trials."
            ]
          },
          "M2.18": {
            "titolo": "Conditioning and Bayes’ rule",
            "verifica": [
              "A source emits a signal in 20% of trials. A detector fires with probability 0.9 when the signal is present and 0.1 otherwise. Given a click, how likely is a signal?",
              "The joint probability of signal and click is 0.2 × 0.9 = 0.18. A click without a signal has probability 0.8 × 0.1 = 0.08. Bayes’ rule gives 0.18/0.26 = 9/13."
            ]
          },
          "M2.19": {
            "titolo": "Joint and marginal distributions",
            "verifica": [
              "Binary variables X and Y have joint probabilities 0.4 for 00, 0.1 for 01, 0.2 for 10 and 0.3 for 11. Are they independent?",
              "Summing cells gives P(X = 1) = 0.5 and P(Y = 1) = 0.4. Their product is 0.2, whereas P(11) = 0.3, ruling out independence."
            ]
          },
          "M2.20": {
            "titolo": "Densities, derivatives and integrals",
            "verifica": [
              "The density f(s) = cs² on [0, 1] vanishes elsewhere. Find c and the probability that s is at most 1/2.",
              "Integrating cs² from 0 to 1 gives c/3, so normalization requires c = 3. Integrating up to 1/2 gives (1/2)³ = 1/8."
            ]
          },
          "M2.21": {
            "titolo": "Gaussian distributions, normalization and overlap",
            "verifica": [
              "Two real Gaussian amplitudes with the same σ have inner product γ = exp[−d²/(8σ²)]. Find γ and its squared magnitude when their centers are 2σ apart.",
              "The exponent is −4σ²/(8σ²) = −1/2, giving γ ≈ 0.607. The squared magnitude is exp(−1) ≈ 0.368."
            ]
          },
          "M2.22": {
            "titolo": "Detection and Poisson counts",
            "verifica": [
              "For the 1,000 pulses on page 314, each with probability 0.003 of a count, find the probability of at least one count. Compare with a Poisson approximation of mean 3.",
              "The binomial probability of zero counts is 0.997¹⁰⁰⁰. Its complement is 1 − 0.997¹⁰⁰⁰ ≈ 0.95044. For a Poisson variable of mean 3 the zero-count probability is exp(−3), giving 1 − exp(−3) ≈ 0.95021."
            ]
          },
          "M2.23": {
            "titolo": "From a vector to a ket",
            "verifica": [
              "Normalize 2|0⟩ + i|1⟩. What is the phase of the second amplitude relative to the first?",
              "The norm is √(4 + 1) = √5. Dividing gives (2|0⟩ + i|1⟩)/√5. The amplitude ratio i/2 has argument π/2."
            ]
          },
          "M2.24": {
            "titolo": "Bras, inner products and the Bloch sphere",
            "verifica": [
              "Write the bra and find the Bloch vector for |ψ⟩ = (2|0⟩ + i|1⟩)/√5.",
              "The bra is (2⟨0| − i⟨1|)/√5. For amplitudes a and b, a* b = 2i/5. Doubling the real and imaginary parts gives x = 0 and y = 4/5. Finally z = |a|² − |b|² = 3/5."
            ]
          },
          "M2.25": {
            "titolo": "Outer products and projectors",
            "verifica": [
              "Let P = |+⟩⟨+| with |+⟩ = (|0⟩ + |1⟩)/√2. Find P|0⟩ and P²|0⟩.",
              "Since ⟨+|0⟩ = 1/√2, we get P|0⟩ = |+⟩/√2. A second application leaves this vector unchanged because ⟨+|+⟩ = 1."
            ]
          },
          "M2.26": {
            "titolo": "Pauli, Hadamard and phase gates",
            "verifica": [
              "Apply H, then Z, then H to |0⟩. What is the result?",
              "H prepares |+⟩. Z reverses the sign of the |1⟩ component, giving |−⟩. The final H sends |−⟩ to |1⟩. The product HZH acts as X."
            ]
          },
          "M2.27": {
            "titolo": "Rotations and Bloch coordinates",
            "verifica": [
              "Given Rₓ(θ) = exp(−iθX/2), find Rₓ(π/2)|0⟩ and the resulting Bloch direction.",
              "The coefficients of I and X are 1/√2 and −i/√2, giving (|0⟩ − i|1⟩)/√2. Equal weights and relative phase −π/2 place the vector along −Y."
            ]
          },
          "M2.28": {
            "titolo": "Eigenstates and spectral projectors",
            "verifica": [
              "Y has rows (0, −i) and (i, 0). Verify that (1, i)ᵀ/√2 has eigenvalue +1 and write its projector.",
              "The product has components (−i)i/√2 = 1/√2 and i/√2. The outer product with the bra gives P₊ = (I + Y)/2, with rows (1, −i)/2 and (i, 1)/2."
            ]
          },
          "M2.29": {
            "titolo": "The Born rule",
            "verifica": [
              "Measure X, Y or Z on separate copies of (2|0⟩ + i|1⟩)/√5. What is the probability of +1 in each case?",
              "The Bloch vector is (0, 4/5, 3/5). For each axis the probability is (1 + r)/2, where r is the corresponding component. This gives 1/2 for X, 9/10 for Y and 4/5 for Z."
            ]
          },
          "M2.30": {
            "titolo": "Measurement and the conditional state",
            "verifica": [
              "Measuring Z on (2|0⟩ + i|1⟩)/√5 yields −1. What is the post-measurement state? Can an immediate second Z measurement give +1?",
              "The projection i|1⟩/√5 has norm 1/√5. The conditional state i|1⟩ equals |1⟩ up to global phase. With no intervening evolution, +1 has probability zero."
            ]
          },
          "M2.31": {
            "titolo": "Expectation and variance of an observable",
            "verifica": [
              "Measuring Y yields +1 with probability 9/10 and −1 with probability 1/10. Find the mean and variance.",
              "The mean is 9/10 − 1/10 = 4/5. Both outcomes square to 1, so the second moment is 1. The variance is 1 − 16/25 = 9/25."
            ]
          },
          "M2.32": {
            "titolo": "Incompatibility and successive measurements",
            "verifica": [
              "Prepare |+⟩, measure Z and discard the outcome. How likely is +1 in a subsequent X measurement?",
              "Z gives |0⟩ or |1⟩ with equal probability. Each gives P(X = +1) = 1/2, so the weighted average is 1/2. Measuring X directly on |+⟩ would give +1 with certainty."
            ]
          },
          "M2.33": {
            "titolo": "Composite systems and local readout",
            "verifica": [
              "Measure both qubits of (|00⟩ + |11⟩)/√2 in the computational basis. Find P(first = 0) and P(second = 0 given first = 0).",
              "Only 00 and 11 occur, each with weight 1/2. The first qubit reads 0 in half the trials. In those trials the second always reads 0, so the conditional probability is 1."
            ]
          },
          "M2.34": {
            "titolo": "Density matrices and mixed preparations",
            "verifica": [
              "A source prepares |0⟩ and |1⟩ with equal probability. How can you distinguish this mixture from pure |+⟩ if Z gives the same expected frequencies?",
              "The mixture has density matrix I/2. Measuring X on many copies gives an expected frequency of +1 of 1/2 for the mixture and 1 for pure |+⟩."
            ]
          },
          "M2.35": {
            "titolo": "Partial trace and purity",
            "verifica": [
              "A partial trace gives ρ with rows (1, γ)/2 and (γ, 1)/2. Find the purity for γ = 1/2.",
              "Both diagonal entries of ρ² are (1 + γ²)/4. Their sum is Tr(ρ²) = (1 + γ²)/2 = 5/8. A value below 1 indicates a mixed state."
            ]
          },
          "M2.36": {
            "titolo": "A complete measurement experiment",
            "verifica": [
              "Observable A has rows (1, 1−i) and (1+i, 0) and eigenvalues 2 and −1. On (2, i)ᵀ/√5, P(2) = 13/15. Find the mean and variance.",
              "P(−1) = 2/15. The mean is (26 − 2)/15 = 8/5. The second moment is (52 + 2)/15 = 18/5. Subtracting (8/5)² gives 26/25."
            ]
          },
          "M2.37": {
            "titolo": "From measurements to circuits",
            "verifica": [
              "A circuit prepares |0⟩ and applies H followed by S = diag(1, i). Which product describes the sequence? Which Y outcome is certain?",
              "The operator closest to the ket acts first. We get SH|0⟩ = (|0⟩ + i|1⟩)/√2, a Y eigenstate with eigenvalue +1. The measurement gives +1 with certainty."
            ]
          }
        },
        "introduzione": "Horizontal and vertical polarization amplitudes of 0.6 and 0.8i give outcome probabilities of 0.36 and 0.64. Predicting the frequencies observed after rotating the apparatus requires expressing the same vector in a new basis. Matrices describe this change of basis and help us calculate the state after measurement."
      },
      "pagine": 514,
      "edizione": "Ars Computandi Quantica",
      "lezioni": [
        {
          "id": "M2.01",
          "titolo": "Prerequisiti e struttura del modulo",
          "da": 1,
          "a": 10,
          "letture": [],
          "approfondimenti": [
            "ma",
            "alg"
          ]
        },
        {
          "id": "M2.02",
          "titolo": "Numeri complessi e forma polare",
          "da": 11,
          "a": 32,
          "letture": [],
          "approfondimenti": [
            "mq",
            "phase"
          ]
        },
        {
          "id": "M2.03",
          "titolo": "Vettori, basi e coordinate",
          "da": 33,
          "a": 44,
          "letture": [
            "basis",
            "maa"
          ],
          "approfondimenti": []
        },
        {
          "id": "M2.04",
          "titolo": "Prodotto interno e ortogonalità",
          "da": 45,
          "a": 75,
          "letture": [
            "inner",
            "maa"
          ],
          "approfondimenti": []
        },
        {
          "id": "M2.05",
          "titolo": "Matrici e trasformazioni lineari",
          "da": 76,
          "a": 88,
          "letture": [
            "mat"
          ],
          "approfondimenti": [
            "maop"
          ]
        },
        {
          "id": "M2.06",
          "titolo": "Aggiunto, hermitiane e unitarie",
          "da": 89,
          "a": 100,
          "letture": [
            "adj"
          ],
          "approfondimenti": [
            "mug"
          ]
        },
        {
          "id": "M2.07",
          "titolo": "Autovalori e autovettori",
          "da": 101,
          "a": 112,
          "letture": [
            "eig"
          ],
          "approfondimenti": [
            "adj"
          ]
        },
        {
          "id": "M2.08",
          "titolo": "Diagonalizzazione e spettro",
          "da": 113,
          "a": 137,
          "letture": [
            "adj",
            "eig"
          ],
          "approfondimenti": [
            "svd"
          ]
        },
        {
          "id": "M2.09",
          "titolo": "Cambio di base e commutatori",
          "da": 138,
          "a": 159,
          "letture": [
            "comm"
          ],
          "approfondimenti": [
            "basis"
          ]
        },
        {
          "id": "M2.10",
          "titolo": "Nucleo, immagine e rango",
          "da": 160,
          "a": 166,
          "letture": [],
          "approfondimenti": [
            "mat",
            "svd"
          ]
        },
        {
          "id": "M2.11",
          "titolo": "Prodotto tensoriale",
          "da": 167,
          "a": 179,
          "letture": [
            "tensor",
            "matens"
          ],
          "approfondimenti": []
        },
        {
          "id": "M2.12",
          "titolo": "Funzioni di matrici ed evoluzione",
          "da": 180,
          "a": 202,
          "letture": [
            "func",
            "ev"
          ],
          "approfondimenti": [
            "pulse"
          ]
        },
        {
          "id": "M2.13",
          "titolo": "Problema integrato di algebra",
          "da": 203,
          "a": 214,
          "letture": [],
          "approfondimenti": [
            "adj",
            "func"
          ]
        },
        {
          "id": "M2.14",
          "titolo": "Esiti, eventi e variabili casuali",
          "da": 215,
          "a": 228,
          "letture": [
            "prob"
          ],
          "approfondimenti": []
        },
        {
          "id": "M2.15",
          "titolo": "Media, varianza e dispersione",
          "da": 229,
          "a": 241,
          "letture": [
            "prob"
          ],
          "approfondimenti": [
            "proj"
          ]
        },
        {
          "id": "M2.16",
          "titolo": "Binomiale e ripetizione delle prove",
          "da": 242,
          "a": 252,
          "letture": [],
          "approfondimenti": [
            "prob",
            "chern"
          ]
        },
        {
          "id": "M2.17",
          "titolo": "Frequenze e precisione campionaria",
          "da": 253,
          "a": 263,
          "letture": [],
          "approfondimenti": [
            "chern"
          ]
        },
        {
          "id": "M2.18",
          "titolo": "Condizionamento e formula di Bayes",
          "da": 264,
          "a": 270,
          "letture": [
            "prob"
          ],
          "approfondimenti": []
        },
        {
          "id": "M2.19",
          "titolo": "Distribuzioni congiunte e marginali",
          "da": 271,
          "a": 280,
          "letture": [
            "prob"
          ],
          "approfondimenti": [
            "mgen"
          ]
        },
        {
          "id": "M2.20",
          "titolo": "Densità, derivate e integrali",
          "da": 281,
          "a": 295,
          "letture": [],
          "approfondimenti": []
        },
        {
          "id": "M2.21",
          "titolo": "Gaussiana, normalizzazione e sovrapposizione",
          "da": 296,
          "a": 311,
          "letture": [],
          "approfondimenti": [
            "wave"
          ]
        },
        {
          "id": "M2.22",
          "titolo": "Rivelazione e conteggi di Poisson",
          "da": 312,
          "a": 316,
          "letture": [
            "poiss"
          ],
          "approfondimenti": [
            "rate"
          ]
        },
        {
          "id": "M2.23",
          "titolo": "Dal vettore al ket",
          "da": 317,
          "a": 330,
          "letture": [
            "maa",
            "state"
          ],
          "approfondimenti": [
            "mq"
          ]
        },
        {
          "id": "M2.24",
          "titolo": "Bra, prodotto interno e sfera di Bloch",
          "da": 331,
          "a": 344,
          "letture": [
            "maa",
            "inner"
          ],
          "approfondimenti": [
            "hb"
          ]
        },
        {
          "id": "M2.25",
          "titolo": "Prodotto diadico e proiettori",
          "da": 345,
          "a": 353,
          "letture": [
            "maop",
            "adj"
          ],
          "approfondimenti": [
            "proj"
          ]
        },
        {
          "id": "M2.26",
          "titolo": "Pauli, Hadamard e fase",
          "da": 354,
          "a": 368,
          "letture": [
            "one",
            "pauli"
          ],
          "approfondimenti": [
            "mhad"
          ]
        },
        {
          "id": "M2.27",
          "titolo": "Rotazioni e coordinate di Bloch",
          "da": 369,
          "a": 388,
          "letture": [
            "rot",
            "spin"
          ],
          "approfondimenti": [
            "mu"
          ]
        },
        {
          "id": "M2.28",
          "titolo": "Autostati e proiettori spettrali",
          "da": 389,
          "a": 395,
          "letture": [
            "adj"
          ],
          "approfondimenti": [
            "proj"
          ]
        },
        {
          "id": "M2.29",
          "titolo": "Regola di Born",
          "da": 396,
          "a": 409,
          "letture": [
            "mb",
            "meas"
          ],
          "approfondimenti": [
            "gmeas"
          ]
        },
        {
          "id": "M2.30",
          "titolo": "Misura e stato condizionato",
          "da": 410,
          "a": 423,
          "letture": [
            "proj",
            "mp"
          ],
          "approfondimenti": [
            "povm"
          ]
        },
        {
          "id": "M2.31",
          "titolo": "Media e varianza di un’osservabile",
          "da": 424,
          "a": 432,
          "letture": [
            "proj"
          ],
          "approfondimenti": [
            "prob"
          ]
        },
        {
          "id": "M2.32",
          "titolo": "Incompatibilità e misure successive",
          "da": 433,
          "a": 448,
          "letture": [
            "comm",
            "proj"
          ],
          "approfondimenti": []
        },
        {
          "id": "M2.33",
          "titolo": "Sistemi composti e letture locali",
          "da": 449,
          "a": 458,
          "letture": [
            "comp",
            "mgen"
          ],
          "approfondimenti": [
            "tensor"
          ]
        },
        {
          "id": "M2.34",
          "titolo": "Matrice densità e preparazioni miste",
          "da": 459,
          "a": 468,
          "letture": [
            "mix",
            "rho"
          ],
          "approfondimenti": [
            "grho"
          ]
        },
        {
          "id": "M2.35",
          "titolo": "Traccia parziale e purezza",
          "da": 469,
          "a": 487,
          "letture": [
            "red"
          ],
          "approfondimenti": [
            "sch",
            "gs"
          ]
        },
        {
          "id": "M2.36",
          "titolo": "Esperimento completo di misura",
          "da": 488,
          "a": 512,
          "letture": [],
          "approfondimenti": [
            "adj",
            "proj"
          ]
        },
        {
          "id": "M2.37",
          "titolo": "Raccordo con i circuiti",
          "da": 513,
          "a": 514,
          "letture": [],
          "approfondimenti": [
            "mc",
            "circ"
          ]
        }
      ],
      "parti": [
        {
          "inizio": 1,
          "titolo": "Introduzione"
        },
        {
          "inizio": 11,
          "titolo": "Vettori e trasformazioni"
        },
        {
          "inizio": 215,
          "titolo": "Probabilità e dati"
        },
        {
          "inizio": 317,
          "titolo": "Stati e misura"
        }
      ],
      "titoli": [
        "Fondamenti matematici",
        "Le ampiezze nel piano complesso",
        "Le probabilità delle uscite H e V",
        "Indice del modulo",
        "I · Vettori e trasformazioni",
        "Vettori e trasformazioni",
        "Dalla polarizzazione alle coordinate",
        "L’effetto della fase sulle previsioni",
        "Piano reale, piano complesso e sfera di Bloch",
        "Prerequisiti di algebra e geometria",
        "Numeri complessi",
        "Parte reale e parte immaginaria",
        "Somma di numeri complessi",
        "Il prodotto e la relazione i²=-1",
        "La moltiplicazione per i come rotazione",
        "Il coniugio come riflessione",
        "Modulo e normalizzazione",
        "Il quadrato e il modulo quadro",
        "Divisione per un numero complesso",
        "Angoli e proiezioni sulla circonferenza",
        "L’esponenziale come limite di polinomi",
        "La convergenza consente di raggruppare i termini",
        "Le potenze pari e dispari di i",
        "Le due serie ricostruiscono seno e coseno",
        "Modulo e argomento nella forma polare",
        "Riconoscere il quadrante",
        "Un angolo di meno sessanta gradi",
        "Prodotti e potenze diventano rotazioni",
        "Il quadrato e il cubo in forma polare",
        "Prodotti e quozienti in forma polare",
        "Le quattro radici di uno",
        "Controllare tutte le quattro radici",
        "Vettori, basi e coordinate",
        "Scalari e vettori complessi",
        "Leggere indici, somme e trasposte",
        "Costruire una combinazione",
        "Indipendenza lineare",
        "Verifica dell’indipendenza tramite un sistema",
        "Rappresentazione di un vettore in una base",
        "Unicità delle coordinate",
        "Coordinate nella base delle diagonali",
        "Dimensione e sottospazi",
        "Una dimensione complessa, due parametri reali",
        "Tre vettori in tre dimensioni",
        "Prodotto interno e ortogonalità",
        "Il coniugio nel prodotto interno",
        "Prodotto interno, aggiunto e linearità",
        "Linearità nel secondo argomento",
        "Un prodotto interno completo",
        "Norma, normalizzazione e ortogonalità",
        "Una base ortonormale seleziona le coordinate",
        "Normalizzare e verificare",
        "Proiezione e residuo",
        "Il procedimento di Gram–Schmidt",
        "La sottrazione elimina ogni componente precedente",
        "L’indipendenza garantisce una direzione residua",
        "La componente da sottrarre nel piano reale",
        "Normalizzazione del residuo reale",
        "Proiezione e residuo in uno spazio complesso",
        "Norma e ortogonalità del secondo vettore",
        "La disuguaglianza di Cauchy–Schwarz",
        "Separare la componente parallela",
        "Sviluppare la norma dei due termini",
        "Disuguaglianza di Cauchy–Schwarz e caso di uguaglianza",
        "Verificare Cauchy–Schwarz sui numeri",
        "La lunghezza della somma",
        "Dimostrare la disuguaglianza triangolare",
        "Le tre lunghezze del triangolo",
        "Ampiezze e notazione di Dirac",
        "Il prodotto interno come prodotto riga per colonna",
        "La proiezione sulla direzione +",
        "Il modulo quadro della proiezione +",
        "La proiezione sulla direzione -",
        "Il modulo quadro della proiezione -",
        "Confrontare le distribuzioni nelle due basi",
        "Matrici e trasformazioni lineari",
        "Linearità e costruzione della matrice",
        "Dalla legge alle colonne",
        "Trasformare un vettore",
        "Comporre due trasformazioni",
        "Il prodotto di matrici AB",
        "Il prodotto nell’ordine inverso BA",
        "Determinante e inversa",
        "Verificare la formula dell’inversa",
        "Calcolare e verificare l’inversa",
        "Controllare l’inversa nei due ordini",
        "Invertire una composizione",
        "Il controllo nell’altro ordine",
        "Aggiunto, hermitiane e unitarie",
        "Trasposta, coniugata e aggiunta",
        "L’aggiunto di un prodotto",
        "Trasposta, coniugata e aggiunta",
        "L’aggiunto e il prodotto interno",
        "Matrici hermitiane",
        "Controllare la matrice hermitiana",
        "Matrici unitarie",
        "Le colonne di una matrice unitaria",
        "Verificare l’unitarietà",
        "Conservazione della norma",
        "Matrici hermitiane e matrici unitarie",
        "Autovalori e autovettori",
        "Direzioni invarianti",
        "L’equazione caratteristica",
        "Calcolo del polinomio caratteristico",
        "Le radici del polinomio caratteristico",
        "Autovettore per λ=4",
        "Autovettore per λ=1",
        "Controllare il secondo autovettore",
        "Gli autovalori di una matrice hermitiana sono reali",
        "Autovalori distinti, direzioni ortogonali",
        "Autovalori degeneri e autospazi",
        "Una matrice priva di una base di autovettori",
        "Diagonalizzazione e spettro",
        "Teorema spettrale in dimensione finita",
        "Il primo autovettore di una hermitiana",
        "L’ortogonale al primo autovettore è invariante",
        "Completare la base mediante induzione",
        "Le componenti proprie si trasformano separatamente",
        "Costruire e applicare il proiettore",
        "Il proiettore sulla direzione e₁",
        "Il proiettore sulla direzione e₂",
        "Il proiettore sulla direzione e₃",
        "Il proiettore sull’intero autospazio",
        "Proiettori spettrali",
        "Ortogonalità dei proiettori spettrali",
        "Costruire il primo proiettore",
        "Il secondo proiettore spettrale",
        "Secondo proiettore e completezza",
        "Le due componenti e i loro pesi",
        "Separare e ricomporre un vettore",
        "Traccia, determinante e molteplicità",
        "Invarianza della traccia per cambio di base",
        "Classi di operatori dopo il teorema spettrale",
        "Una matrice normale e la sua aggiunta",
        "Autovettori comuni a un operatore normale e al suo aggiunto",
        "Ridurre il problema al complemento ortogonale",
        "La diagonalizzazione unitaria caratterizza la normalità",
        "Cambio di base e commutatori",
        "La matrice che cambia le coordinate",
        "Seguire il vettore attraverso le coordinate",
        "Coordinate su assi a 45°",
        "Verificare inversa e ricostruzione",
        "Coordinate rispetto a una base obliqua",
        "L’inversa ricava i coefficienti nella base",
        "La norma nelle coordinate oblique",
        "I prodotti del cambio di base",
        "Completare il prodotto S† RS",
        "Rappresentazione di una rotazione in due basi",
        "Il commutatore di due operatori",
        "Sviluppare le regole del commutatore",
        "Calcolare XZ e ZX prima di sottrarli",
        "Commutatore di X e Z",
        "La fase globale nei prodotti XZ e ZX",
        "Due ordini che preparano stati ortogonali",
        "Una lettura che distingue i due ordini",
        "Una forma quadratica hermitiana",
        "Ricavare i pesi del baricentro",
        "La commutazione conserva gli autospazi",
        "Una base propria comune implica commutazione",
        "Nucleo, immagine e rango",
        "Le direzioni annullate e quelle raggiunte",
        "Completare una base del nucleo",
        "Contare le direzioni indipendenti in uscita",
        "Una direzione nel nucleo della matrice",
        "Soluzioni di Av=0 in dimensione tre",
        "Nucleo e rango di una matrice 3×3",
        "Prodotto tensoriale",
        "La base delle coppie",
        "Costruire le coordinate delle coppie",
        "Espandere il prodotto di due vettori",
        "Il criterio di fattorizzazione per due qubit",
        "Ricavare i due fattori",
        "La fattorizzazione quando a=0",
        "Vettori separabili e vettori non separabili",
        "Prodotto di Kronecker e operazioni locali",
        "Azione del prodotto tensoriale su due vettori",
        "Comporre due operazioni sui fattori",
        "Scambiare soltanto il primo fattore",
        "Scambiare il secondo fattore",
        "Funzioni di matrici",
        "Dalle potenze al calcolo funzionale",
        "H² per prodotto diretto",
        "H² dalla decomposizione spettrale",
        "Le due direzioni proprie di X",
        "Esponenziale di X",
        "Dalle fasi opposte a seno e coseno",
        "Ricomporre seni e coseni",
        "Un generatore assegna una velocità alle fasi",
        "La coordinata di Bloch della lettura 0/1",
        "Ricavare la coordinata della lettura diagonale",
        "Le probabilità della lettura con fase immaginaria",
        "Completare la mappa delle tre letture",
        "Due energie producono una fase relativa",
        "Seguire la fase relativa lungo l’equatore",
        "Ricombinare lo stato evoluto",
        "La probabilità dell’uscita 0",
        "La probabilità dell’uscita 1",
        "Costruire una rotazione a partire dagli autovettori",
        "Distribuire le due fasi sui proiettori",
        "Dalla rotazione alle probabilità",
        "Il mezzo angolo delle ampiezze sulla sfera",
        "Durata e angolo di rotazione di un impulso",
        "Un calcolo con i proiettori spettrali",
        "La matrice e il vettore iniziale",
        "Spettro di M",
        "Controllare le direzioni proprie di M",
        "I singoli prodotti dei proiettori di M",
        "I due proiettori",
        "Proprietà dei proiettori",
        "Verificare anche il secondo proiettore",
        "Calcolo diretto",
        "Il quadrato di M e il secondo momento",
        "Calcolare le coordinate proprie di v",
        "Controllo spettrale",
        "II · Probabilità e dati",
        "Probabilità e dati",
        "Esiti ed eventi",
        "Esiti ed eventi nel lancio di un dado",
        "Assegnare probabilità coerenti",
        "Normalizzare quattro pesi",
        "Unione, intersezione e complementare",
        "Due eventi nello stesso lancio",
        "Variabili aleatorie discrete",
        "Una funzione sugli esiti",
        "Indipendenza e prodotto delle probabilità",
        "Due lanci, tre valori",
        "Raggruppare sei esiti non equiprobabili",
        "Cambiare la variabile, conservare i pesi",
        "Valore atteso",
        "Una media pesata",
        "Calcolare il baricentro",
        "Linearità del valore atteso",
        "La media di una somma",
        "Il secondo momento di una variabile aleatoria",
        "Varianza e dispersione",
        "Misurare gli scarti dalla media",
        "La varianza in funzione dei primi due momenti",
        "Media e momento secondo",
        "Controllare con gli scarti",
        "Stessa media, dispersioni diverse",
        "Varianza nulla e valori certi",
        "Prove ripetute e binomiale",
        "Lo schema di Bernoulli",
        "Contare le disposizioni senza contarle due volte",
        "Da una sequenza al conteggio",
        "I cinque coefficienti per quattro prove",
        "Calcolare i fattori delle probabilità",
        "Quattro prove con p=1/3",
        "Completare e controllare la distribuzione",
        "Media e varianza del numero di successi",
        "I termini che coinvolgono due prove",
        "Derivare la varianza della binomiale",
        "Frequenze e precisione",
        "Varianza dopo una trasformazione affine",
        "Dai conteggi alle frequenze",
        "216 successi su 400 prove",
        "Numero di prove e precisione della stima",
        "La media del prodotto di due prove indipendenti",
        "Media e varianza dei dati osservati",
        "Scarti dalla media osservata",
        "La dispersione della media campionaria",
        "Origine del fattore n-1 nella varianza campionaria",
        "Distinguere le due varianze",
        "Condizionamento e Bayes",
        "Restrizione e rinormalizzazione",
        "Un lancio di dado con informazione parziale",
        "Scomporre l’evento osservato",
        "Ricavare la formula di Bayes",
        "Un rivelatore e una condizione rara",
        "Interpretare il segnale positivo",
        "Distribuzioni congiunte",
        "Una tabella sulle coppie",
        "Somme per righe e colonne",
        "Verificare l’indipendenza",
        "Fare una media sulla tabella delle coppie",
        "Il segno della covarianza",
        "Calcolare la covarianza",
        "Stesse marginali, legami diversi",
        "Covarianza nulla ma dipendenza",
        "Dalle coppie di esiti ai tempi registrati",
        "Dai conteggi ai tempi di rivelazione",
        "Normalizzare tutte le barre osservate",
        "Una somma su intervalli sempre più piccoli",
        "Confrontare un modello e un campione",
        "Altezza della densità e probabilità di un intervallo",
        "La pendenza come rapporto incrementale",
        "Calcolare la derivata del quadrato",
        "L’incremento del prodotto",
        "Il limite dell’incremento del prodotto",
        "La derivata di una funzione composta",
        "Dagli incrementi di una primitiva all’area",
        "Il limite delle somme dà l’integrale",
        "Ricavare l’integrazione per parti",
        "La derivata di s³ e una primitiva di s²",
        "Integrazione per parti su un intervallo finito",
        "La normalizzazione richiede un’area finita",
        "Il quadrato dell’integrale diventa un’area pesata",
        "Sommare le corone concentriche del disco",
        "Valutare esplicitamente l’integrale sul disco",
        "Confrontare il quadrato con i due dischi",
        "Ricavare la costante della densità",
        "Normalizzare il profilo di larghezza 1/2",
        "Traslare una densità gaussiana",
        "La densità centrata ha media nulla",
        "La traslazione determina la media",
        "Calcolare la varianza gaussiana",
        "Probabilità uguali e fasi diverse in due intervalli",
        "Il prodotto interno conserva l’informazione di fase",
        "Confrontare ampiezze associate agli stessi tempi",
        "Riunire i due esponenti",
        "Sovrapposizione di due profili gaussiani",
        "Dai pesi ai conteggi",
        "Svolgere i prodotti del modello di rivelazione",
        "Probabilità di un conteggio nullo con media tre",
        "Calcolare la probabilità di osservare proprio tre eventi",
        "Dalle frequenze alle ampiezze",
        "III · Stati e misura",
        "Stati e misura",
        "Dal vettore al ket",
        "La rappresentazione di uno stato puro",
        "Normalizzazione di uno stato con ampiezze 2 e i",
        "Fase globale e stato fisico",
        "La fase relativa distingue gli stati",
        "Eliminare la fase comune alle ampiezze",
        "Ricavare i due angoli della sfera",
        "Coordinate di Bloch dalle ampiezze",
        "Le identità che producono il doppio angolo",
        "Dagli angoli alle coordinate di Bloch",
        "Lo stato ricorrente sulla sfera",
        "Angolo di polarizzazione e angolo sulla sfera di Bloch",
        "Bra e prodotto interno",
        "Dal ket al bra",
        "Due proprietà da tenere distinte",
        "Costruire il bra e controllare la norma",
        "Prodotto interno fra due stati",
        "Le coordinate come prodotti interni",
        "La seconda coordinata nella base +,-",
        "Cambiare base allo stato ricorrente",
        "Ortogonalità sul piano e sulla sfera",
        "Moltiplicare l’ampiezza per il suo coniugato",
        "Ricavare la sovrapposizione sulla sfera",
        "Il contributo dei moduli alla sovrapposizione",
        "Il contributo delle fasi alla sovrapposizione",
        "Completare il calcolo della sovrapposizione",
        "Prodotto diadico e proiettori",
        "Due ordini, due risultati",
        "Prodotto diadico completo",
        "Il proiettore su uno stato",
        "Aggiunto, traccia e fase del proiettore",
        "Le quattro entrate di Pψ²",
        "Proiettore dello stato ricorrente",
        "Completezza e ricostruzione",
        "Costruire i proiettori della base",
        "Operatori e trasformazioni del qubit",
        "Scrivere un operatore in notazione di Dirac",
        "Le tre matrici di Pauli",
        "La rotazione di mezzo giro intorno a x",
        "La rotazione di mezzo giro intorno a y",
        "La rotazione di mezzo giro intorno a z",
        "Applicare Y allo stato ricorrente",
        "Lo stesso calcolo con bra e ket",
        "La porta di Hadamard e il cambio di base",
        "Le quattro azioni di Hadamard",
        "Calcolare la trasformazione di Bloch per Hadamard",
        "Cambiare le coordinate o trasformare lo stato",
        "Una porta di fase",
        "L’operatore che fissa l’asse di rotazione",
        "Verificare tutte le entrate di N²",
        "Le porte come rotazioni sulla sfera",
        "Ricavare la formula mediante lo spettro",
        "Un quarto di giro intorno all’asse x",
        "Verificare la rotazione sulle coordinate",
        "Separare la fase di una matrice unitaria",
        "Ricostruire la seconda colonna",
        "Esprimere la matrice con quattro numeri reali",
        "Determinare l’asse e l’angolo",
        "I prodotti XY e YX",
        "I prodotti YZ e ZY",
        "I prodotti ZX e XZ",
        "Raggruppare le nove coppie",
        "Leggere il vettore di Bloch nel proiettore",
        "Sviluppare tutti i termini della coniugazione",
        "Calcolare il commutatore delle due direzioni",
        "Calcolare il prodotto con N sui due lati",
        "Riconoscere la formula di rotazione",
        "Separare il moto parallelo e perpendicolare",
        "Confrontare il risultato con la formula geometrica",
        "Una rotazione calcolata sulle ampiezze",
        "Autostati e decomposizione spettrale",
        "Autostati e autovalori di Z",
        "Autostati di Y",
        "Le seconde equazioni e la normalizzazione",
        "Proiettori e spettro di Y",
        "Costruire un’osservabile dai risultati",
        "Spettro degenere e traccia",
        "Regola di Born",
        "Dalle componenti alle probabilità",
        "La probabilità nelle tre scritture equivalenti",
        "Completezza della misura e normalizzazione dei pesi",
        "Misura di Z",
        "Misura di X",
        "Misura di Y",
        "I proiettori della misura degenere",
        "Una misura con degenerazione",
        "La base completa dell’analizzatore",
        "Svolgere il prodotto delle due fasi",
        "Ricavare le identità di differenza",
        "Born e polarizzazione lineare",
        "Calcolare anche l’uscita ortogonale",
        "Misura e aggiornamento dello stato",
        "Proiezione e rinormalizzazione",
        "Dopo l’esito +1 di Y",
        "Dopo l’esito -1 di Y",
        "Aggiornamento dentro un autospazio",
        "Lo stato condizionato all’esito 5",
        "Preparare |0⟩ e misurare Z",
        "Inserire una misura di X",
        "Le quattro ampiezze della misura finale",
        "Chiudere la sequenza Z→X→Z",
        "Normalizzare gli stati dei quattro percorsi",
        "Condizionamento classico e misura quantistica",
        "Misurare un autovalore degenere",
        "Il secondo esito completa la misura",
        "Valori medi e dispersioni quantistiche",
        "Derivare il valore medio",
        "Media di Y per due vie",
        "La dispersione di una misura",
        "Varianza e scarto di Y",
        "Le coordinate di Bloch come valori medi",
        "Le tre componenti della sfera",
        "Dalla varianza a una norma quadra",
        "Condizione per un esito certo della misura",
        "Osservabili incompatibili",
        "Compatibilità e base comune",
        "Confrontare i due ordini di misura",
        "Leggere i termini della disuguaglianza",
        "Derivare il limite di Robertson",
        "Il commutatore nella disuguaglianza di Robertson",
        "Il limite dipende dalla preparazione",
        "I due prodotti prima della sottrazione",
        "Calcolare [Y,Z]",
        "La misura di Z seguita da quella di Y",
        "Invertire l’ordine delle due misure",
        "Le matrici di Pauli applicate allo stato |+⟩",
        "Saturazione nello stato |+⟩",
        "Le matrici di Pauli sullo stato con Y=+1",
        "Lo stesso limite in un altro stato",
        "Deviazioni standard ammissibili per X e Z",
        "Sistemi composti",
        "La notazione per due sistemi",
        "Uno stato prodotto",
        "Uno stato che non si fattorizza",
        "Misurare il primo qubit",
        "La distribuzione locale quando il primo esito è ignoto",
        "Espandere i due prodotti tensoriali",
        "La stessa coppia nella base +,-",
        "Somma delle ampiezze e probabilità",
        "Distinguere correlazione ed entanglement",
        "Confrontare le due preparazioni nella stessa base",
        "Raccogliere in una matrice tutte le probabilità",
        "Una probabilità dalla matrice densità",
        "Descrivere una preparazione scelta casualmente",
        "Le miscele come baricentri nella palla di Bloch",
        "Positività degli stati e palla di Bloch",
        "Le stesse probabilità H/V possono nascondere preparazioni diverse",
        "La preparazione pura nella base diagonale",
        "La miscela nella medesima base di misura",
        "Previsioni locali per uno stato congiunto",
        "Ricavare le probabilità locali",
        "Riprendere le tracce ambientali del primo modulo",
        "Elemento 00 della traccia parziale",
        "Elemento 01 della traccia parziale",
        "Elemento 10 della traccia parziale",
        "Elemento 11 della traccia parziale",
        "La matrice ridotta e i suoi casi limite",
        "La probabilità locale dell’esito +",
        "La probabilità locale dell’esito -",
        "Confrontare le entrate delle due matrici",
        "Ricavare tutte le coordinate locali",
        "Moltiplicare la matrice locale per se stessa",
        "La purezza dello stato congiunto",
        "Verificare che la matrice descriva uno stato possibile",
        "Una traccia ambientale con fase complessa",
        "Conservare il coniugio nelle coerenze",
        "La fase delle coerenze orienta il vettore locale",
        "Avvicinare due profili temporali",
        "Dal ritardo residuo alle due probabilità",
        "Una misura quantistica completa",
        "Calcolo degli esiti e dello stato dopo la misura",
        "Preparare lo stato iniziale con due trasformazioni",
        "Sviluppare e fattorizzare il polinomio",
        "Passo 1 · Hermitianità e polinomio",
        "Passo 2 · Primo autostato",
        "Passo 3 · Secondo autostato",
        "Le entrate dei due prodotti esterni",
        "Passo 4 · I proiettori",
        "Passo 5 · Completezza e ricostruzione",
        "Le due direzioni proprie sulla sfera",
        "L’osservabile come analizzatore lungo un asse",
        "Passo 6 · Ampiezze degli esiti",
        "Passo 7 · Probabilità",
        "Controllare i pesi mediante la geometria",
        "Passo 8 · Media e momento secondo",
        "Passo 9 · Dispersione",
        "Passo 10 · Controllo matriciale della media",
        "Calcolare le quattro entrate di A²",
        "Passo 11 · Controllo del momento secondo",
        "Passo 12 · Lo stato dopo l’esito maggiore",
        "Lo stato dopo l’esito -1",
        "Realizzare l’analizzatore mediante un cambio di base",
        "Dal calcolo alla misura",
        "Riferimenti bibliografici",
        "Dalle operazioni alle porte di un circuito",
        "Collegamenti fra fenomeni, calcoli e misure"
      ],
      "capitoli": [
        {
          "inizio": 11,
          "titolo": "Numeri complessi"
        },
        {
          "inizio": 33,
          "titolo": "Vettori, basi e coordinate"
        },
        {
          "inizio": 45,
          "titolo": "Prodotto interno e ortogonalità"
        },
        {
          "inizio": 76,
          "titolo": "Matrici e trasformazioni lineari"
        },
        {
          "inizio": 89,
          "titolo": "Aggiunto, hermitiane e unitarie"
        },
        {
          "inizio": 101,
          "titolo": "Autovalori e autovettori"
        },
        {
          "inizio": 113,
          "titolo": "Diagonalizzazione e spettro"
        },
        {
          "inizio": 138,
          "titolo": "Cambio di base e commutatori"
        },
        {
          "inizio": 160,
          "titolo": "Nucleo, immagine e rango"
        },
        {
          "inizio": 167,
          "titolo": "Prodotto tensoriale"
        },
        {
          "inizio": 180,
          "titolo": "Funzioni di matrici"
        },
        {
          "inizio": 203,
          "titolo": "Un calcolo con i proiettori spettrali"
        },
        {
          "inizio": 217,
          "titolo": "Esiti ed eventi"
        },
        {
          "inizio": 223,
          "titolo": "Variabili aleatorie discrete"
        },
        {
          "inizio": 229,
          "titolo": "Valore atteso"
        },
        {
          "inizio": 235,
          "titolo": "Varianza e dispersione"
        },
        {
          "inizio": 242,
          "titolo": "Prove ripetute e binomiale"
        },
        {
          "inizio": 253,
          "titolo": "Frequenze e precisione"
        },
        {
          "inizio": 264,
          "titolo": "Condizionamento e Bayes"
        },
        {
          "inizio": 271,
          "titolo": "Distribuzioni congiunte"
        },
        {
          "inizio": 319,
          "titolo": "Dal vettore al ket"
        },
        {
          "inizio": 331,
          "titolo": "Bra e prodotto interno"
        },
        {
          "inizio": 345,
          "titolo": "Prodotto diadico e proiettori"
        },
        {
          "inizio": 354,
          "titolo": "Operatori e trasformazioni del qubit"
        },
        {
          "inizio": 389,
          "titolo": "Autostati e decomposizione spettrale"
        },
        {
          "inizio": 396,
          "titolo": "Regola di Born"
        },
        {
          "inizio": 410,
          "titolo": "Misura e aggiornamento dello stato"
        },
        {
          "inizio": 424,
          "titolo": "Valori medi e dispersioni quantistiche"
        },
        {
          "inizio": 433,
          "titolo": "Osservabili incompatibili"
        },
        {
          "inizio": 449,
          "titolo": "Sistemi composti"
        },
        {
          "inizio": 488,
          "titolo": "Una misura quantistica completa"
        }
      ]
    },
    {
      "numero": 3,
      "titolo": "Circuiti quantistici",
      "introduzione": "Nel primo circuito il qubit attraversa X e poi H, perciò la matrice che agisce sullo stato iniziale è HX. Lo stesso ordine dei prodotti permette di seguire la preparazione di una coppia di Bell. Con più registri, la logica reversibile e l’interferenza permettono di distinguere le classi di funzioni nei circuiti di Deutsch e Deutsch–Jozsa.",
      "pdf": "Slide/Modulo_03/Modulo_03.pdf",
      "inglese": {
        "titolo": "Quantum circuits",
        "pdf": "Slide/Modulo_03/Modulo_03_en.pdf",
        "parti": [
          "Gates and interference",
          "Registers and reversible logic",
          "Deutsch and Deutsch–Jozsa",
          "Proofs and examples",
          "References and conventions"
        ],
        "lezioni": {
          "M3.01": {
            "titolo": "Reading and running a circuit",
            "verifica": [
              "A circuit prepares |0⟩ and applies X then H. Which matrix acts on the input? What are the probabilities of 0 and 1?",
              "The product is HX. X sends |0⟩ to |1⟩, so the second column of H gives (|0⟩ − |1⟩)/√2. Both squared magnitudes are 1/2."
            ]
          },
          "M3.02": {
            "titolo": "The X, Z and Hadamard gates",
            "verifica": [
              "Apply H to (2|0⟩ + i|1⟩)/√5. How can you verify that both outcomes are equally likely?",
              "The rows of H give (2 + i)/√10 and (2 − i)/√10. The conjugate numerators have squared magnitude 4 + 1 = 5, so each probability is 5/10."
            ]
          },
          "M3.03": {
            "titolo": "Composition and inverse operations",
            "verifica": [
              "A circuit applies H, then Z, then X. In what order should you apply the gates to undo it?",
              "The circuit matrix is XZH. Its inverse is H†Z†X† = HZX. Apply X, Z and finally H. The full product HZXXZH reduces to HZZH and then to the identity."
            ]
          },
          "M3.04": {
            "titolo": "Global phase, relative phase and interference",
            "verifica": [
              "For (|0⟩ + exp(iφ)|1⟩)/√2, find the probability of 0 after H at φ = 2π/3. What changes if you multiply the input by i?",
              "The amplitude of 0 is (1 + exp(iφ))/2. Its squared magnitude is (1 + cos φ)/2 = (1 − 1/2)/2 = 1/4. The global factor i multiplies both outputs and leaves the weights unchanged."
            ]
          },
          "M3.05": {
            "titolo": "Two-qubit registers",
            "verifica": [
              "In the basis 00, 01, 10, 11 apply H ⊗ I to |01⟩. Which column entries become nonzero?",
              "The first qubit goes from |0⟩ to |+⟩ while the second stays in |1⟩. The state (|01⟩ + |11⟩)/√2 has column (0, 1, 0, 1)ᵀ/√2, with nonzero entries at zero-based indices 1 and 3."
            ]
          },
          "M3.06": {
            "titolo": "CNOT and Bell state preparation",
            "verifica": [
              "Starting from |00⟩, apply H on the first wire and CNOT from the first to the second. Find P(11), P(first = 1) and P(second = 1 given first = 1).",
              "H gives (|00⟩ + |10⟩)/√2. CNOT maps |10⟩ to |11⟩, so 00 and 11 each have probability 1/2. The first two answers are both 1/2. The conditional probability is (1/2)/(1/2) = 1."
            ]
          },
          "M3.07": {
            "titolo": "Toffoli and reversible AND",
            "verifica": [
              "Compare Toffoli on |110⟩ and |111⟩. Where does AND appear if the target starts at 1?",
              "With both controls at 1 the target flips, swapping these strings. For t = 1 the third wire yields 1 ⊕ ab, the complement of AND."
            ]
          },
          "M3.08": {
            "titolo": "Toffoli on a superposition",
            "verifica": [
              "Apply Toffoli to (3|010⟩ + 4i|110⟩)/5. How likely is 1 on the third wire? What is the conditional state?",
              "The result is (3|010⟩ + 4i|111⟩)/5. Outcome 1 has weight 16/25. Dividing the projection by its norm 4/5 gives i|111⟩, equivalent to |111⟩ up to global phase."
            ]
          },
          "M3.09": {
            "titolo": "Deutsch’s problem and the oracle",
            "verifica": [
              "In Deutsch’s algorithm take f(0) = 1 and f(1) = 0. With the ancilla in |−⟩, what are the first qubit’s amplitudes before and after the last H?",
              "The signs are −1 and +1, giving (−|0⟩ + |1⟩)/√2 = −|−⟩. The last H yields −|1⟩. The measurement therefore gives 1 with certainty, identifying a balanced function."
            ]
          },
          "M3.10": {
            "titolo": "The role of the ancilla",
            "verifica": [
              "Repeat Deutsch’s algorithm for f(x) = x with the target in |+⟩ before the oracle. Can the first wire still distinguish the two classes?",
              "Since X|+⟩ = |+⟩, both branches retain the same factor and the first wire stays in |+⟩. The final H yields |0⟩ even for the identity function. Every function gives this same outcome."
            ]
          },
          "M3.11": {
            "titolo": "Deutsch–Jozsa with several bits",
            "verifica": [
              "Is f(x₁,x₂,x₃) = x₁ ⊕ (x₂x₃) balanced? What is the probability of 000 in Deutsch–Jozsa?",
              "For each fixed pair (x₂,x₃), changing x₁ reverses f. Four inputs give 0 and four give 1. The amplitude of 000 is (4 − 4)/8 = 0, so its probability is zero."
            ]
          },
          "M3.12": {
            "titolo": "Checking reversibility",
            "verifica": [
              "How can the oracle U_f be reversible when f is constant?",
              "It preserves x and replaces y with y ⊕ f(x). Repeating gives y ⊕ f(x) ⊕ f(x) = y. Every basis vector returns to its starting point, and linearity extends this to every state."
            ]
          },
          "M3.13": {
            "titolo": "Alternative preparations and phase kickback",
            "verifica": [
              "The control is (2|0⟩ + i|1⟩)/√5. How does CNOT change it with target |+⟩ or |−⟩?",
              "For |+⟩ the X eigenvalue is +1 and the control stays unchanged. For |−⟩ it is −1, giving (2|0⟩ − i|1⟩)/√5. The computational basis weights are 4/5 and 1/5 in both cases."
            ]
          },
          "M3.14": {
            "titolo": "Computation, phase and uncomputation",
            "verifica": [
              "Apply Toffoli, then Z on the third qubit, then Toffoli again to (3|010⟩ + 4|110⟩)/5. Which phase remains on the data?",
              "The |010⟩ term stays unchanged. The |110⟩ term becomes |111⟩, acquires a factor −1 and returns as −|110⟩. The result is [(3|01⟩ − 4|11⟩)/5] ⊗ |0⟩, with the ancilla separate from the data."
            ]
          },
          "M3.15": {
            "titolo": "References and conventions",
            "verifica": [
              "Here the top wire is the first bit. What is the index of |101⟩ in the three-qubit basis? How do you interpret this string at the output of register A in Deutsch–Jozsa?",
              "The zero-based index is 1 × 4 + 0 × 2 + 1 = 5. The OR of the three bits is 1. Under the promise, any string other than 000 identifies the balanced class."
            ]
          }
        },
        "introduzione": "The first circuit applies X and then H, so the matrix acting on the initial state is HX. Following the same order of multiplication lets us trace the preparation of a Bell pair. With several registers, reversible logic and interference distinguish classes of functions in the Deutsch and Deutsch–Jozsa circuits."
      },
      "pagine": 177,
      "edizione": "Ars Computandi Quantica",
      "lezioni": [
        {
          "id": "M3.01",
          "titolo": "Lettura ed esecuzione del circuito",
          "da": 1,
          "a": 10,
          "letture": [
            "mc",
            "circ"
          ],
          "approfondimenti": [
            "model"
          ]
        },
        {
          "id": "M3.02",
          "titolo": "Porte X, Z e Hadamard",
          "da": 11,
          "a": 25,
          "letture": [
            "one",
            "mhad"
          ],
          "approfondimenti": [
            "pauli",
            "gg"
          ]
        },
        {
          "id": "M3.03",
          "titolo": "Composizione e operazione inversa",
          "da": 26,
          "a": 35,
          "letture": [
            "mops",
            "mug"
          ],
          "approfondimenti": [
            "adj"
          ]
        },
        {
          "id": "M3.04",
          "titolo": "Fase comune, fase relativa e interferenza",
          "da": 36,
          "a": 46,
          "letture": [
            "phase"
          ],
          "approfondimenti": [
            "int",
            "mzi"
          ]
        },
        {
          "id": "M3.05",
          "titolo": "Registri a due qubit",
          "da": 47,
          "a": 58,
          "letture": [
            "tensor",
            "mbit"
          ],
          "approfondimenti": [
            "many"
          ]
        },
        {
          "id": "M3.06",
          "titolo": "CNOT e preparazione di Bell",
          "da": 59,
          "a": 71,
          "letture": [
            "gate",
            "mbell"
          ],
          "approfondimenti": [
            "mct"
          ]
        },
        {
          "id": "M3.07",
          "titolo": "Toffoli e calcolo reversibile di AND",
          "da": 72,
          "a": 84,
          "letture": [
            "mrev",
            "ctrl"
          ],
          "approfondimenti": [
            "mt"
          ]
        },
        {
          "id": "M3.08",
          "titolo": "Toffoli su una sovrapposizione",
          "da": 85,
          "a": 93,
          "letture": [],
          "approfondimenti": [
            "mt",
            "comp"
          ]
        },
        {
          "id": "M3.09",
          "titolo": "Problema di Deutsch e oracolo",
          "da": 94,
          "a": 114,
          "letture": [
            "md",
            "deu"
          ],
          "approfondimenti": [
            "gd"
          ]
        },
        {
          "id": "M3.10",
          "titolo": "Ruolo dell’ausiliario",
          "da": 115,
          "a": 118,
          "letture": [
            "md"
          ],
          "approfondimenti": [
            "malt"
          ]
        },
        {
          "id": "M3.11",
          "titolo": "Deutsch–Jozsa su più bit",
          "da": 119,
          "a": 147,
          "letture": [
            "dj"
          ],
          "approfondimenti": [
            "parallel"
          ]
        },
        {
          "id": "M3.12",
          "titolo": "Verifiche di reversibilità",
          "da": 148,
          "a": 154,
          "letture": [
            "maux"
          ],
          "approfondimenti": [
            "rev"
          ]
        },
        {
          "id": "M3.13",
          "titolo": "Preparazioni alternative e ritorno di fase",
          "da": 155,
          "a": 170,
          "letture": [],
          "approfondimenti": [
            "malt",
            "oracle"
          ]
        },
        {
          "id": "M3.14",
          "titolo": "Calcolo, fase e ripristino",
          "da": 171,
          "a": 176,
          "letture": [
            "maux"
          ],
          "approfondimenti": [
            "rev"
          ]
        },
        {
          "id": "M3.15",
          "titolo": "Bibliografia e convenzioni",
          "da": 177,
          "a": 177,
          "letture": [],
          "approfondimenti": [
            "mproc"
          ]
        }
      ],
      "parti": [
        {
          "inizio": 1,
          "titolo": "Porte e interferenza",
          "codice": "01",
          "etichetta": "CAPITOLI 01–04"
        },
        {
          "inizio": 47,
          "titolo": "Registri e logica reversibile",
          "codice": "02",
          "etichetta": "CAPITOLI 05–06"
        },
        {
          "inizio": 94,
          "titolo": "Deutsch e Deutsch–Jozsa",
          "codice": "03",
          "etichetta": "CAPITOLI 07–09"
        },
        {
          "inizio": 148,
          "titolo": "Dimostrazioni ed esempi",
          "codice": "A–C",
          "etichetta": "APPENDICI A–C"
        },
        {
          "inizio": 177,
          "titolo": "Fonti e convenzioni",
          "codice": "Fonti",
          "etichetta": "RIFERIMENTI"
        }
      ],
      "titoli": [
        "Circuiti quantistici",
        "Indice del modulo",
        "Il primo circuito, da sinistra a destra",
        "Le ampiezze nel simulatore",
        "La sequenza X, H",
        "Probabilità e stati dopo la misura",
        "Conteggi attesi e frequenze",
        "Le coordinate di Bloch di uno stato puro",
        "La norma del vettore di Bloch",
        "Quattro stati di riferimento sulla sfera",
        "Le porte X, Z e Hadamard",
        "Preparazione dello stato di riferimento",
        "Applicare X a uno stato complesso",
        "Lo scambio delle probabilità",
        "La geometria dello scambio X",
        "Applicare Z allo stesso ingresso",
        "La geometria del cambio di segno Z",
        "Hadamard sui vettori di base",
        "Distinguere gli stati |+⟩ e |−⟩",
        "Hadamard su due ampiezze complesse",
        "Probabilità dopo le porte X, Z e H",
        "Le coordinate di Bloch dopo Hadamard",
        "La differenza tra le probabilità di 0 e 1",
        "Hadamard sullo stato di riferimento",
        "L’asse di rotazione di Hadamard",
        "Due Hadamard restituiscono l’ingresso",
        "Le inverse di X e Z",
        "Prima X, poi H",
        "Invertire l’ordine delle porte",
        "La sequenza X, H sulla sfera di Bloch",
        "La sequenza H, X sulla sfera di Bloch",
        "L’inversa di una sequenza unitaria",
        "Eseguire H e poi Z",
        "Applicare il circuito inverso",
        "L’identità HZH = X",
        "L’effetto di una fase globale",
        "La fase globale nella sfera di Bloch",
        "Una fase relativa fra due componenti",
        "Ricombinare senza cambio di fase",
        "Ricombinare dopo un cambio di segno",
        "La sequenza H, Z, H sulla sfera",
        "Interferenza con una fase relativa arbitraria",
        "Le probabilità in funzione della fase",
        "Quattro valori della fase",
        "La fase relativa sul piano equatoriale",
        "Probabilità e quota del vettore di Bloch",
        "La base di un registro a due qubit",
        "Costruire due stati prodotto",
        "Un prodotto con ampiezze complesse",
        "Le probabilità di uno stato prodotto",
        "Costruire il prodotto tensoriale di matrici",
        "Hadamard sul primo qubit",
        "Hadamard sul secondo qubit",
        "La porta X sul primo o sul secondo filo",
        "Due Hadamard e ingresso 00",
        "Due Hadamard e ingresso 01",
        "Due operazioni locali su uno stato prodotto",
        "Verifica mediante la matrice del registro",
        "La CNOT nella base di calcolo",
        "L’azione della CNOT su quattro ampiezze",
        "Preparare la sovrapposizione iniziale",
        "Applicare il controllo coerente",
        "Probabilità congiunte e marginali",
        "La misura del primo qubit della coppia di Bell",
        "La non separabilità della coppia di Bell",
        "La condizione per la clonazione universale",
        "Copiare i vettori della base con la CNOT",
        "La coppia di Bell e il prodotto di due copie",
        "Il teorema di non clonazione",
        "Una porta locale su una coppia di Bell",
        "Invertire la preparazione di Bell",
        "Calcolare AND conservando i due ingressi",
        "La regola completa della porta di Toffoli",
        "Calcolare AND con memoria iniziale zero",
        "Toffoli con il bersaglio iniziale a uno",
        "L’indice di una stringa di tre bit",
        "Dalle immagini della base alla matrice di Toffoli",
        "Moltiplicare la matrice di Toffoli per un ingresso",
        "Le otto componenti del prodotto matrice-vettore",
        "Applicare due volte la stessa porta",
        "Invertire Toffoli e verificarne l’unitarietà",
        "Toffoli con un controllo fissato",
        "Una sovrapposizione con controllo inattivo",
        "Attivare il controllo su una sovrapposizione",
        "La funzione AND su quattro ingressi in sovrapposizione",
        "Probabilità di misura dell’ausiliario",
        "Un ingresso con ampiezze 3/5 e 4/5",
        "Trasferimento delle ampiezze con Toffoli",
        "Dalle ampiezze alle probabilità dell’ausiliario",
        "Condizionare lo stato all’esito 0 dell’ausiliario",
        "Condizionare lo stato all’esito 1 dell’ausiliario",
        "Trasformare un’ampiezza complessa con Toffoli",
        "La misura del bersaglio e la fase relativa",
        "La classificazione delle funzioni a un bit",
        "Il costo classico della classificazione esatta",
        "L’argomento e il bersaglio dell’oracolo",
        "Lo XOR rende reversibile l’aggiornamento",
        "Realizzare le due funzioni costanti",
        "L’oracolo della funzione identità",
        "L’oracolo della funzione complemento",
        "Il circuito di Deutsch",
        "La preparazione dei due registri",
        "Lo stato prima dell’oracolo",
        "Sviluppo nella base di calcolo",
        "Applicare l’oracolo a ciascun ingresso della base",
        "Ricomporre i contributi dopo l’oracolo",
        "Il segno prodotto dallo scambio",
        "Sostituire i due segni nello stato congiunto",
        "La fase globale del primo registro",
        "La fase relativa codifica la classe",
        "Espandere l’azione dell’ultima Hadamard",
        "I coefficienti dei due esiti",
        "Leggere zero per le funzioni costanti",
        "Leggere uno per le funzioni bilanciate",
        "L’ausiliario come autostato di X",
        "La classe della funzione nel primo qubit",
        "Il primo qubit sulla sfera di Bloch",
        "Le interrogazioni nel problema di Deutsch",
        "La promessa di Deutsch–Jozsa",
        "Quattro interrogazioni su otto ingressi",
        "Il costo classico nel caso peggiore",
        "Il circuito di Deutsch–Jozsa",
        "La preparazione del registro a due qubit",
        "L’oracolo della parità",
        "Comporre due CNOT sullo stesso bersaglio",
        "Due inversioni restituiscono il valore iniziale",
        "Verificare gli otto ingressi dell’oracolo",
        "Dallo scambio al segno di fase",
        "Ricomporre i segni prodotti dall’oracolo",
        "Calcolare le quattro ampiezze dopo Hadamard",
        "La classificazione a partire dalla misura",
        "Scrivere la preparazione per n qubit",
        "Applicare la stessa regola di fase a ogni stringa",
        "Il prodotto scalare binario",
        "Espandere la Hadamard sull’intero registro",
        "Raccogliere i contributi diretti allo stesso esito",
        "L’ampiezza della stringa di soli zeri",
        "Le funzioni costanti producono la stringa zero",
        "Le funzioni bilanciate escludono la stringa zero",
        "Una funzione bilanciata a tre bit",
        "Un oracolo con CNOT e Toffoli",
        "Distribuire i segni sulle otto componenti",
        "Fattorizzare il primo qubit e trasformarlo",
        "Calcolare le quattro ampiezze dei qubit rimanenti",
        "Quattro esiti per una sola classe",
        "Il costo in interrogazioni per una risposta certa",
        "Il costo classico con errore ammesso",
        "Reversibilità per funzioni con uscite coincidenti",
        "Applicare due volte l’oracolo ripristina i dati",
        "Le colonne dell’oracolo sono ortonormali",
        "Costruire la matrice che agisce sul registro congiunto",
        "La fattorizzazione dalle quattro componenti",
        "Autovettori e autovalori della porta X",
        "Due vettori normalizzati con fasi diverse",
        "Il ritorno di fase per ampiezze arbitrarie",
        "CNOT con il bersaglio nello stato |+⟩",
        "CNOT con il bersaglio nello stato |−⟩",
        "Esempio numerico con il bersaglio in |+⟩",
        "Esempio numerico con il bersaglio in |−⟩",
        "Due bersagli, due effetti sul controllo",
        "Deutsch con l’ausiliario in |+⟩",
        "La risposta con il bersaglio in |+⟩",
        "Deutsch con l’ausiliario in zero",
        "La misura immediata restituisce una sola coppia",
        "Misurare il primo registro e conservare il bersaglio",
        "La CNOT su un ingresso complesso",
        "Probabilità e correlazioni dopo la CNOT",
        "Ingresso complesso e bersaglio in |−⟩",
        "Hadamard combina le ampiezze complesse",
        "La dipendenza dalla preparazione iniziale",
        "Il calcolo coerente di AND",
        "La fase controllata dal valore di AND",
        "Ripristino del qubit ausiliario",
        "La sequenza su due ampiezze diverse",
        "Il segno della seconda ampiezza",
        "Lo stato dei dati dopo il ripristino",
        "Riferimenti e convenzioni"
      ],
      "capitoli": [
        {
          "inizio": 3,
          "titolo": "Lettura ed esecuzione",
          "codice": "01"
        },
        {
          "inizio": 11,
          "titolo": "Porte a un qubit",
          "codice": "02"
        },
        {
          "inizio": 26,
          "titolo": "Composizione e inversione",
          "codice": "03"
        },
        {
          "inizio": 36,
          "titolo": "Fasi e interferenza",
          "codice": "04"
        },
        {
          "inizio": 47,
          "titolo": "Registri a due qubit",
          "codice": "05"
        },
        {
          "inizio": 59,
          "titolo": "CNOT, Toffoli e ausiliari",
          "codice": "06"
        },
        {
          "inizio": 94,
          "titolo": "Algoritmo di Deutsch",
          "codice": "07"
        },
        {
          "inizio": 115,
          "titolo": "Il ruolo dell’ausiliario",
          "codice": "08"
        },
        {
          "inizio": 119,
          "titolo": "Algoritmo di Deutsch–Jozsa",
          "codice": "09"
        },
        {
          "inizio": 148,
          "titolo": "Verifiche e dimostrazioni",
          "codice": "A"
        },
        {
          "inizio": 155,
          "titolo": "Preparazioni alternative",
          "codice": "B"
        },
        {
          "inizio": 171,
          "titolo": "AND, fase e ripristino",
          "codice": "C"
        }
      ],
      "titoloIndice": "Indice dei 9 capitoli e delle 3 appendici",
      "ultimaVoce": "Riferimenti e convenzioni"
    },
    {
      "numero": 4,
      "titolo": "Bernstein–Vazirani e Simon",
      "introduzione": "Per la stringa 101, il circuito ideale di Bernstein–Vazirani restituisce i tre coefficienti della parità in una sola misura. Nel circuito di Simon, le letture 010 e 111 forniscono due equazioni indipendenti. Gli esempi a due e tre bit collegano le ampiezze alle probabilità di misura e al numero di interrogazioni necessarie.",
      "pdf": "Slide/Modulo_04/Modulo_04.pdf",
      "inglese": {
        "titolo": "Bernstein–Vazirani and Simon",
        "pdf": "Slide/Modulo_04/Modulo_04_en.pdf",
        "parti": [
          "Bernstein–Vazirani",
          "Simon",
          "Probabilities and resources",
          "Comparing the algorithms",
          "Calculations for Simon pairs"
        ],
        "lezioni": {
          "M4.01": {
            "titolo": "Hidden parity and query counts",
            "verifica": [
              "For a two-bit parity function, f(10) = 1 and f(01) = 0. Find f(11).",
              "These inputs isolate s₁ = 1 and s₀ = 0. Thus s = 10 and f(11) = 1 ⊕ 0 = 1."
            ]
          },
          "M4.02": {
            "titolo": "Two-bit Bernstein–Vazirani",
            "verifica": [
              "For s = 11, what signs follow the oracle in the order 00, 01, 10, 11? Which outcome follows the Hadamards?",
              "The parities 0, 1, 1, 0 give signs +, −, −, +, matching row 11 of H ⊗ H. The other inner products vanish, so measurement gives 11."
            ]
          },
          "M4.03": {
            "titolo": "Three-bit Bernstein–Vazirani",
            "verifica": [
              "For s = 101, how does the amplitude sign change from 001 to 011? From 001 to 101?",
              "The middle bit has coefficient zero, so both 001 and 011 have negative signs. In 101 both outer bits are one, making the parity zero and the sign positive."
            ]
          },
          "M4.04": {
            "titolo": "CNOT and Hadamard readout",
            "verifica": [
              "A CNOT has the left qubit as control. What output does 01 give if you apply H to both qubits before and after CNOT?",
              "Conjugation swaps control and target. The right qubit is one, so it flips the left qubit. The output is 11."
            ]
          },
          "M4.05": {
            "titolo": "Limiting cases and the affine term",
            "verifica": [
              "With s = 011, how can you distinguish b = 1 from b = 0 in the affine family?",
              "The final Bernstein–Vazirani amplitudes for 011 are −1 and +1. Both squared magnitudes equal one. Querying 000 with target zero returns b."
            ]
          },
          "M4.06": {
            "titolo": "Circuit cost and resources",
            "verifica": [
              "How many classical queries determine a five-bit parity exactly? How many Hadamards surround the quantum oracle?",
              "Distinguishing 32 possible strings requires at least five binary answers. Querying the five basis vectors suffices. The circuit uses one query and 5 + 1 + 5 = 11 Hadamards."
            ]
          },
          "M4.07": {
            "titolo": "Simon’s promise on two bits",
            "verifica": [
              "In the two-bit Simon problem, f(01) = f(11). Find s and the partner of 00.",
              "The inputs are distinct, so s = 01 ⊕ 11 = 10. The partner of 00 is 00 ⊕ 10 = 10."
            ]
          },
          "M4.08": {
            "titolo": "The oracle and the two measurement registers",
            "verifica": [
              "For s = 10, outcome B = 0 selects 00 and 10. What probabilities appear on A after the Hadamards?",
              "The normalized pair is (|00⟩ + |10⟩)/√2. The amplitudes of 10 and 11 cancel, leaving 00 and 01 with probability 1/2 each."
            ]
          },
          "M4.09": {
            "titolo": "An unobserved register and a second example",
            "verifica": [
              "For s = 11, does skipping the measurement of B change the probability of reading 11 on A?",
              "It remains 1/2. The two values of B label orthogonal states, so for A = 11 we add the squared magnitudes 1/4 + 1/4."
            ]
          },
          "M4.10": {
            "titolo": "Two three-bit examples of Simon’s problem",
            "verifica": [
              "Measurements give 000, 010, 010 and 111. Which rows are independent, and what string do they determine?",
              "Rows 010 and 111 impose s₁ = 0 and s₂ ⊕ s₁ ⊕ s₀ = 0. This leaves 000 and 101. The promise excludes 000, giving s = 101."
            ]
          },
          "M4.11": {
            "titolo": "Labels and the linear system",
            "verifica": [
              "Why does replacing labels 00, 01, 10 and 11 with four distinct three-bit strings preserve the distribution on A?",
              "The encoding preserves the pairs, so the Hadamards act on the same inputs for each pair. The four B states remain orthogonal and the probabilities add as before."
            ]
          },
          "M4.12": {
            "titolo": "Trial count and success probability",
            "verifica": [
              "For s = 101, how likely is rank two within three independent trials?",
              "Of 64 equally likely sequences, one contains only 000 and 3 × 7 contain just one distinct nonzero outcome. The remaining 42 have rank two, giving 42/64 = 21/32."
            ]
          },
          "M4.13": {
            "titolo": "Classical comparison and resources",
            "verifica": [
              "Draw three distinct inputs uniformly from eight. What is the probability of completing at least one Simon pair?",
              "To avoid a pair, the second draw has six choices out of seven and the third has four out of six. The probability of avoiding a pair is 4/7, giving a complement of 3/7."
            ]
          },
          "M4.14": {
            "titolo": "Comparing the two procedures",
            "verifica": [
              "How likely is it to read 101 directly in the two circuits for s = 101? What changes when looking for 111 with s = 111?",
              "Bernstein–Vazirani returns s with certainty in both cases. In Simon’s circuit 101 · 101 = 0 modulo two, giving probability 1/4 for 101. Since 111 · 111 = 1 modulo two, the probability of 111 is zero."
            ]
          },
          "M4.15": {
            "titolo": "Appendix of calculations",
            "verifica": [
              "For the normalized pair 001, 100, what amplitude does 101 have after three Hadamards?",
              "The binary inner products 001 · 101 and 100 · 101 both equal one. Each contribution is −1/4. The total amplitude is −1/2 and the probability conditional on the pair is 1/4."
            ]
          }
        },
        "introduzione": "For the string 101, the ideal Bernstein–Vazirani circuit returns all three parity coefficients in a single measurement. In Simon’s circuit, outcomes 010 and 111 supply two independent equations. Using the same notation for two- and three-bit examples connects the amplitudes to measurement probabilities and query counts."
      },
      "pagine": 179,
      "edizione": "Ars Computandi Quantica",
      "lezioni": [
        {
          "id": "M4.01",
          "titolo": "Parità nascosta e confronto delle interrogazioni",
          "da": 1,
          "a": 6,
          "letture": [
            "mbv"
          ],
          "approfondimenti": [
            "cost"
          ]
        },
        {
          "id": "M4.02",
          "titolo": "Bernstein–Vazirani a due bit",
          "da": 7,
          "a": 21,
          "letture": [
            "mbv"
          ],
          "approfondimenti": [
            "gate"
          ]
        },
        {
          "id": "M4.03",
          "titolo": "Bernstein–Vazirani a tre bit",
          "da": 22,
          "a": 32,
          "letture": [
            "mbv"
          ],
          "approfondimenti": []
        },
        {
          "id": "M4.04",
          "titolo": "CNOT e lettura delle Hadamard",
          "da": 33,
          "a": 44,
          "letture": [
            "mbv"
          ],
          "approfondimenti": [
            "mhad"
          ]
        },
        {
          "id": "M4.05",
          "titolo": "Casi limite e termine affine",
          "da": 45,
          "a": 56,
          "letture": [],
          "approfondimenti": [
            "mbv",
            "phase"
          ]
        },
        {
          "id": "M4.06",
          "titolo": "Costo e risorse del circuito",
          "da": 57,
          "a": 59,
          "letture": [
            "mbv"
          ],
          "approfondimenti": [
            "cost"
          ]
        },
        {
          "id": "M4.07",
          "titolo": "Simon e promessa su due bit",
          "da": 60,
          "a": 66,
          "letture": [
            "ms"
          ],
          "approfondimenti": []
        },
        {
          "id": "M4.08",
          "titolo": "Oracolo, misura e lettura dei due registri",
          "da": 67,
          "a": 78,
          "letture": [
            "ms"
          ],
          "approfondimenti": [
            "mgen"
          ]
        },
        {
          "id": "M4.09",
          "titolo": "Registro non osservato e seconda istanza",
          "da": 79,
          "a": 94,
          "letture": [
            "ms"
          ],
          "approfondimenti": [
            "red"
          ]
        },
        {
          "id": "M4.10",
          "titolo": "Simon a tre bit, due esempi",
          "da": 95,
          "a": 125,
          "letture": [
            "ms"
          ],
          "approfondimenti": []
        },
        {
          "id": "M4.11",
          "titolo": "Etichette e sistema lineare",
          "da": 126,
          "a": 133,
          "letture": [
            "ms"
          ],
          "approfondimenti": []
        },
        {
          "id": "M4.12",
          "titolo": "Numero di prove e probabilità di riuscita",
          "da": 134,
          "a": 146,
          "letture": [
            "mspb"
          ],
          "approfondimenti": [
            "ms"
          ]
        },
        {
          "id": "M4.13",
          "titolo": "Confronto classico e risorse",
          "da": 147,
          "a": 155,
          "letture": [
            "ms"
          ],
          "approfondimenti": [
            "cost"
          ]
        },
        {
          "id": "M4.14",
          "titolo": "Confronto fra i due procedimenti",
          "da": 156,
          "a": 158,
          "letture": [
            "mbv",
            "ms"
          ],
          "approfondimenti": []
        },
        {
          "id": "M4.15",
          "titolo": "Appendice di calcoli",
          "da": 159,
          "a": 179,
          "letture": [],
          "approfondimenti": [
            "ms",
            "mspb"
          ]
        }
      ],
      "parti": [
        {
          "inizio": 1,
          "titolo": "Bernstein–Vazirani",
          "codice": "01",
          "etichetta": "SEZIONI 01–06"
        },
        {
          "inizio": 60,
          "titolo": "Simon",
          "codice": "02",
          "etichetta": "SEZIONI 07–10"
        },
        {
          "inizio": 134,
          "titolo": "Probabilità e risorse",
          "codice": "03",
          "etichetta": "SEZIONI 11–12"
        },
        {
          "inizio": 156,
          "titolo": "Confronto fra i due algoritmi",
          "codice": "04",
          "etichetta": "SEZIONE 13"
        },
        {
          "inizio": 159,
          "titolo": "Calcoli sulle coppie di Simon",
          "codice": "A",
          "etichetta": "APPENDICE"
        }
      ],
      "titoli": [
        "Bernstein–Vazirani e Simon",
        "Indice del modulo",
        "I coefficienti della parità",
        "La funzione con coefficienti 10",
        "Il coefficiente di sinistra",
        "Il coefficiente di destra",
        "I registri del circuito",
        "Il bersaglio come autostato di X",
        "La sovrapposizione iniziale",
        "I segni per la stringa 10",
        "Una misura subito dopo l’oracolo",
        "La matrice di Hadamard su due qubit",
        "Le ampiezze di 00 e 01 per s = 10",
        "Le ampiezze di 10 e 11 per s = 10",
        "La probabilità di misurare 10",
        "Un fattore per ciascun bit",
        "La parità di entrambi i bit",
        "Lo stato dopo l’oracolo per s = 11",
        "Le ampiezze di 00 e 01 per s = 11",
        "Le ampiezze di 10 e 11 per s = 11",
        "La misura dei due coefficienti",
        "Tre bit e due coefficienti uguali a uno",
        "Gli otto ingressi per s = 101",
        "La preparazione dei quattro qubit",
        "I segni per la stringa 101",
        "La matrice di Hadamard su tre qubit",
        "Le ampiezze di 000 e 001 per s = 101",
        "Le ampiezze di 010 e 011 per s = 101",
        "Le ampiezze di 100 e 101 per s = 101",
        "Le ampiezze di 110 e 111 per s = 101",
        "La distribuzione per s = 101",
        "La fattorizzazione dello stato per s = 101",
        "Un oracolo con due CNOT",
        "Lo scambio dei ruoli nella CNOT per 00 e 01",
        "Lo scambio dei ruoli nella CNOT per 10 e 11",
        "La coniugazione di due CNOT",
        "L’azione del circuito equivalente",
        "Il segno associato all’esito y",
        "La trasformazione di Hadamard su n qubit",
        "Lo stato dopo l’oracolo su n bit",
        "L’ampiezza di un esito fissato",
        "Una somma per ciascun bit",
        "La condizione di annullamento del prodotto",
        "La probabilità di ottenere la stringa nascosta",
        "Il caso di un solo coefficiente",
        "La stringa nulla",
        "Il significato dell’esito 00",
        "Una parità con termine costante",
        "La fase introdotta dal termine costante",
        "Le ampiezze di 000 e 001 con b = 1",
        "Le ampiezze di 010 e 011 con b = 1",
        "Le ampiezze di 100 e 101 con b = 1",
        "Le ampiezze di 110 e 111 con b = 1",
        "La fase globale nella misura",
        "Una seconda interrogazione per il bit b",
        "Le interrogazioni classiche nel caso affine",
        "Le interrogazioni classiche nel caso lineare",
        "Il minimo di interrogazioni classiche",
        "Le risorse di Bernstein–Vazirani",
        "Le coppie nel problema di Simon",
        "Lo XOR dei due ingressi",
        "Una funzione che restituisce il bit di destra",
        "La differenza fra gli ingressi di ogni coppia",
        "La prima risposta dell’oracolo",
        "Due uscite diverse escludono una stringa",
        "La prima coppia con la stessa uscita",
        "I registri dell’oracolo di Simon",
        "La sovrapposizione degli ingressi",
        "L’azione dell’oracolo sui quattro termini",
        "La notazione per i due registri",
        "Il raggruppamento per valore di B",
        "La proiezione sull’esito B = 0",
        "La normalizzazione dello stato di A",
        "Una misura diretta della coppia",
        "La trasformata del primo termine, 00",
        "La trasformata del secondo termine, 10",
        "La cancellazione delle ampiezze di 10 e 11",
        "Gli esiti di A per B = 0",
        "La coppia associata a B = 1",
        "Il segno della componente 01 per B = 1",
        "La distribuzione complessiva di A",
        "Le Hadamard su A senza misura di B",
        "La probabilità marginale su A",
        "Il vincolo imposto dall’esito 01",
        "L’esito 00 e le tre ipotesi",
        "La parità come funzione di Simon",
        "La preparazione per s = 11",
        "Le coppie dopo l’oracolo di parità",
        "Lo stato di A per B = 0 e s = 11",
        "L’interferenza della coppia 00 e 11",
        "L’interferenza della coppia 01 e 10",
        "La distribuzione per s = 11",
        "Il vincolo imposto dall’esito 11",
        "Tre esecuzioni con la stessa funzione",
        "Sette ipotesi per una stringa di tre bit",
        "La tabella della funzione a tre bit",
        "Le quattro coppie per s = 101",
        "Tre CNOT per realizzare la funzione",
        "La preparazione dei cinque qubit",
        "Lo stato congiunto per s = 101",
        "La coppia 000 e 101 per B = 00",
        "Le trasformate di 000 e 101",
        "La somma delle trasformate di 000 e 101",
        "Le probabilità per la coppia 000 e 101",
        "Le ampiezze delle quattro coppie per s = 101",
        "La prima misura dà 000",
        "La misura 010 determina il bit centrale",
        "La ripetizione dell’esito 010",
        "La misura 111 determina la stringa",
        "Le equazioni associate a 010 e 111",
        "La riduzione della matrice delle misure",
        "Una misura diversa ma dipendente",
        "Il rango dopo quattro esecuzioni",
        "Parità di bit adiacenti in una funzione a tre bit",
        "Le uscite della seconda funzione",
        "La preparazione per s = 111",
        "Lo stato congiunto per s = 111",
        "La coppia 000 e 111 per B = 00",
        "Le trasformate di 000 e 111",
        "La somma delle trasformate di 000 e 111",
        "Le ampiezze delle quattro coppie per s = 111",
        "Le tre ipotesi compatibili con 011",
        "La seconda misura dà 101",
        "Due uguaglianze fra i tre bit",
        "La ricostruzione di 111",
        "Una nuova codifica delle uscite",
        "Le ampiezze con la nuova codifica",
        "La promessa di Simon su n bit",
        "La preparazione dei due registri",
        "Lo stato dopo l’oracolo",
        "L’interferenza dei due ingressi di una coppia",
        "La distribuzione uniforme sugli esiti ammessi",
        "Il rango necessario per ricostruire s",
        "Le misure che aumentano il rango",
        "L’attesa media per due righe indipendenti",
        "La probabilità di aumentare il rango",
        "Il numero medio di prove",
        "Le sequenze incomplete dopo tre prove",
        "La probabilità di riuscita entro tre prove",
        "Una base per i quattro esiti",
        "Il rango della matrice delle coordinate",
        "Il conteggio delle colonne indipendenti",
        "La probabilità di riuscita entro r prove",
        "Un limite per la probabilità di insuccesso",
        "L’effetto delle prove aggiuntive",
        "Il numero di prove per dieci bit",
        "La ricerca casuale fra otto ingressi",
        "Tre, quattro e cinque interrogazioni",
        "La probabilità di una coppia fra N ingressi",
        "Il numero di coppie fra q interrogazioni",
        "Una soglia per la ricerca casuale",
        "Il confronto per dieci bit",
        "La linearità come ipotesi aggiuntiva",
        "Il costo di controllare una nuova riga",
        "Le risorse del circuito di Simon",
        "Due funzioni con la stessa stringa 101",
        "Le distribuzioni degli esiti per s = 101",
        "La ricostruzione della stringa nei due circuiti",
        "Appendice di calcoli",
        "La coppia 001 e 100 per B = 01",
        "Le trasformate di 001 e 100",
        "La somma delle trasformate di 001 e 100",
        "La coppia 010 e 111 per B = 10",
        "Le trasformate di 010 e 111",
        "La somma delle trasformate di 010 e 111",
        "La coppia 011 e 110 per B = 11",
        "Le trasformate di 011 e 110",
        "La somma delle trasformate di 011 e 110",
        "La coppia 001 e 110 per B = 01",
        "Le trasformate di 001 e 110",
        "La somma delle trasformate di 001 e 110",
        "La coppia 010 e 101 per B = 11",
        "Le trasformate di 010 e 101",
        "La somma delle trasformate di 010 e 101",
        "La coppia 011 e 100 per B = 10",
        "Le trasformate di 011 e 100",
        "La somma delle trasformate di 011 e 100",
        "Lo stato congiunto con tre bit di uscita",
        "Le ampiezze con le nuove etichette"
      ],
      "capitoli": [
        {
          "inizio": 3,
          "titolo": "I coefficienti di una parità",
          "codice": "01"
        },
        {
          "inizio": 7,
          "titolo": "Il circuito a due bit",
          "codice": "02"
        },
        {
          "inizio": 22,
          "titolo": "La stringa 101",
          "codice": "03"
        },
        {
          "inizio": 33,
          "titolo": "CNOT e dimostrazione generale",
          "codice": "04"
        },
        {
          "inizio": 45,
          "titolo": "Casi limite e termine affine",
          "codice": "05"
        },
        {
          "inizio": 57,
          "titolo": "Risorse di Bernstein–Vazirani",
          "codice": "06"
        },
        {
          "inizio": 60,
          "titolo": "Le coppie di Simon",
          "codice": "07"
        },
        {
          "inizio": 67,
          "titolo": "I due registri e la misura",
          "codice": "08"
        },
        {
          "inizio": 95,
          "titolo": "Due esempi a tre bit",
          "codice": "09"
        },
        {
          "inizio": 126,
          "titolo": "Etichette e caso generale",
          "codice": "10"
        },
        {
          "inizio": 134,
          "titolo": "Prove e probabilità di riuscita",
          "codice": "11"
        },
        {
          "inizio": 147,
          "titolo": "Confronto classico e risorse",
          "codice": "12"
        },
        {
          "inizio": 156,
          "titolo": "Confronto fra i due algoritmi",
          "codice": "13"
        },
        {
          "inizio": 159,
          "titolo": "Appendice di calcoli",
          "codice": "A"
        }
      ],
      "titoloIndice": "Indice delle 13 sezioni e dell’appendice",
      "ultimaVoce": "Le ampiezze con le nuove etichette"
    },
    {
      "numero": 5,
      "titolo": "Shor e richiami matematici",
      "introduzione": "Il periodo delle potenze di un cifrato RSA permette di recuperare il messaggio. La trasformata di Fourier quantistica rende osservabile quel periodo. Segui l’esempio con modulo 55 dalla cifratura alla misura e alla decifrazione.",
      "pdf": "Slide/Modulo_05/Modulo_05.pdf",
      "inglese": {
        "titolo": "Shor’s algorithm",
        "pdf": "Slide/Modulo_05/Modulo_05_en.pdf",
        "parti": [
          "Introduction and terminology",
          "RSA in context",
          "Fourier analysis",
          "Circuit implementation",
          "Appendix and references"
        ],
        "lezioni": {
          "M5.01": {
            "titolo": "Introduction and lesson outline",
            "verifica": [
              "A function on the integers repeats A, B, C, A, B, C indefinitely. A shift by six preserves all values. Is six the least period?",
              "A shift by three also preserves the values, while shifts by one or two change them. The least period is 3, and 6 is a multiple of it."
            ]
          },
          "M5.02": {
            "titolo": "Divisors, coprimality and congruences",
            "verifica": [
              "Find the inverse of 7 modulo 40 using Euclidean division and check your answer.",
              "The divisions give 40 = 5 · 7 + 5, 7 = 5 + 2 and 5 = 2 · 2 + 1. Back substitution gives 1 = 3 · 40 − 17 · 7. The residue of −17 modulo 40 is 23. Indeed 7 · 23 = 161 = 4 · 40 + 1."
            ]
          },
          "M5.03": {
            "titolo": "Powers and order",
            "verifica": [
              "Find the order of 2 modulo 21 and use it to evaluate 2¹³ modulo 21.",
              "Successive powers give residues 2, 4, 8, 16, 11 and 1. The order is 6. Since 13 = 2 · 6 + 1, the residue of 2¹³ equals that of 2¹, namely 2."
            ]
          },
          "M5.04": {
            "titolo": "RSA and its context",
            "verifica": [
              "Encrypt message 8 with the public key N = 55, e = 3. Check that the supplied exponent d = 27 returns the message.",
              "Since 8³ = 512 = 9 · 55 + 17, the ciphertext is 17. The value 17²⁷ has residue 3 modulo 5 and 8 modulo 11. Only 8 between 0 and 54 satisfies both conditions."
            ]
          },
          "M5.05": {
            "titolo": "Periodicity and search cost"
          },
          "M5.06": {
            "titolo": "Fourier series and the discrete Fourier transform",
            "verifica": [
              "A sequence of 32 samples contains an impulse every four positions starting at 0. Which discrete Fourier coefficients are nonzero? What changes if the first impulse is at 1?",
              "The frequency spacing is 32/4 = 8. The nonzero indices are 0, 8, 16 and 24. The shift changes their phases and preserves their magnitudes."
            ]
          },
          "M5.07": {
            "titolo": "Interpreting the results"
          },
          "M5.08": {
            "titolo": "Circuits and work registers"
          },
          "M5.09": {
            "titolo": "Appendix and references"
          }
        },
        "introduzione": "This module introduces the terminology used in the lectures on Shor’s algorithm. The index follows the order of the slides and includes the appendix and references."
      },
      "pagine": 208,
      "edizione": "Ars Computandi Quantica",
      "lezioni": [
        {
          "id": "M5.01",
          "titolo": "Introduzione e struttura della lezione",
          "da": 1,
          "a": 14,
          "letture": [],
          "approfondimenti": [
            "model"
          ]
        },
        {
          "id": "M5.02",
          "titolo": "Divisori, coprimalità e congruenze",
          "da": 15,
          "a": 56,
          "letture": [],
          "approfondimenti": []
        },
        {
          "id": "M5.03",
          "titolo": "Potenze e ordine",
          "da": 57,
          "a": 81,
          "letture": [],
          "approfondimenti": []
        },
        {
          "id": "M5.04",
          "titolo": "Costruzione di RSA e contesto",
          "da": 82,
          "a": 114,
          "letture": [],
          "approfondimenti": []
        },
        {
          "id": "M5.05",
          "titolo": "Periodicità e costo della ricerca",
          "da": 115,
          "a": 136,
          "letture": [],
          "approfondimenti": []
        },
        {
          "id": "M5.06",
          "titolo": "Serie e trasformata discreta di Fourier",
          "da": 137,
          "a": 151,
          "letture": [],
          "approfondimenti": [
            "four"
          ]
        },
        {
          "id": "M5.07",
          "titolo": "Parte applicativa e lettura dei risultati",
          "da": 152,
          "a": 184,
          "letture": [],
          "approfondimenti": []
        },
        {
          "id": "M5.08",
          "titolo": "Circuiti e registri di lavoro",
          "da": 185,
          "a": 200,
          "letture": [],
          "approfondimenti": [
            "ctrl",
            "maux"
          ]
        },
        {
          "id": "M5.09",
          "titolo": "Appendice e riferimenti",
          "da": 201,
          "a": 208,
          "letture": [],
          "approfondimenti": []
        }
      ],
      "parti": [
        {
          "inizio": 1,
          "titolo": "Dal problema di Shor all’ordine di un numero",
          "codice": "01",
          "etichetta": "CAPITOLI 01–04"
        },
        {
          "inizio": 82,
          "titolo": "RSA e periodo del cifrato",
          "codice": "02",
          "etichetta": "CAPITOLI 05–07"
        },
        {
          "inizio": 137,
          "titolo": "Fourier e ricerca del periodo",
          "codice": "03",
          "etichetta": "CAPITOLI 08–10"
        },
        {
          "inizio": 185,
          "titolo": "Realizzazione del circuito",
          "codice": "04",
          "etichetta": "CAPITOLO 11"
        },
        {
          "inizio": 201,
          "titolo": "Fattorizzazione e riferimenti",
          "codice": "A",
          "etichetta": "APPENDICE"
        }
      ],
      "titoli": [
        "L’algoritmo di Shor",
        "Indice dei capitoli 01–06",
        "Indice dei capitoli 07–11 e appendice",
        "Il problema di Shor",
        "Il problema della fattorizzazione",
        "La lunghezza dell’ingresso",
        "Verificare un risultato e trovarlo",
        "La ripetizione dei valori di una funzione",
        "Lo XOR fra stringhe binarie",
        "Le coppie del problema di Simon",
        "L’informazione ottenuta da Simon",
        "Due vincoli e una stringa nascosta",
        "XOR e spostamento di un intero",
        "I numeri che accompagneranno la lezione",
        "Divisori e coprimalità",
        "Divisori e divisioni esatte",
        "I divisori compaiono in coppie",
        "Numeri primi e numeri composti",
        "La scomposizione in fattori primi",
        "I divisori comuni di due interi",
        "Il MCD attraverso i fattori primi",
        "Due numeri coprimi",
        "Un divisore comune maggiore di 1",
        "Quoziente e resto",
        "Sottrarre un multiplo conserva i divisori comuni",
        "Le divisioni dell’algoritmo di Euclide",
        "La regola generale di Euclide",
        "Il divisore dell’ultima divisione",
        "Riconoscere una coppia coprima",
        "Multipli comuni e minimo comune multiplo",
        "Il primo multiplo comune di 2 e 3",
        "Un controllo guidato su 14 e 21",
        "Un controllo guidato su 14 e 15",
        "Congruenze e inversi",
        "Interi con lo stesso resto",
        "La congruenza attraverso la differenza",
        "Un rappresentante fra 0 e N meno 1",
        "Il ritorno dopo un giro completo",
        "Ridurre gli addendi prima della somma",
        "Ridurre i fattori prima del prodotto",
        "I rappresentanti negativi",
        "Una sequenza di riduzioni intermedie",
        "Un prodotto che lascia resto 1",
        "Recuperare il resto iniziale",
        "Una moltiplicazione senza inverso",
        "Rileggere una divisione di Euclide",
        "L’inverso 27 modulo 40",
        "Risalire più divisioni",
        "L’identità di Bézout",
        "La condizione esatta per avere un inverso",
        "Un insieme con un’operazione di gruppo",
        "Il gruppo degli invertibili modulo 15",
        "Moltiplicare senza perdere un ingresso",
        "Ingressi distinti con la stessa uscita",
        "La cancellazione richiede un inverso",
        "Verifica delle definizioni modulari",
        "Potenze e ordine",
        "La base e l’esponente",
        "Una riduzione dopo ogni prodotto",
        "Le potenze di 2 modulo 21",
        "Il ritorno a 1 produce un periodo",
        "L’ordine è il primo ritorno positivo",
        "Il sottogruppo percorso dalle potenze",
        "Un periodo può superare l’ordine",
        "La coprimalità garantisce il ritorno",
        "Una successione che non ritorna a 1",
        "L’esponente come somma di potenze di 2",
        "I quadrati successivi modulo 21",
        "Calcolare una potenza e cercare l’ordine",
        "Un calcolo guidato modulo 15",
        "Contare i residui coprimi",
        "Dodici residui invertibili modulo 21",
        "Il conteggio per un prodotto di due primi",
        "Il teorema di Eulero",
        "Una permutazione rende visibile il teorema",
        "La dimostrazione per un modulo qualunque",
        "L’ordine divide ogni esponente di ritorno",
        "Le classi laterali di un sottogruppo",
        "Il conteggio delle classi e il teorema di Lagrange",
        "Il caso di un modulo primo",
        "Base, ordine e numero di invertibili",
        "La costruzione di RSA",
        "Una chiave pubblica per ricevere messaggi",
        "La scelta dei due primi",
        "L’esponente comune alle basi coprime",
        "Gli esponenti che restituiscono il messaggio",
        "La scelta dell’esponente pubblico",
        "Il calcolo dell’esponente privato",
        "Il ruolo dell’esponente privato",
        "Il modulo dei messaggi e quello degli esponenti",
        "La cifratura del messaggio 7",
        "Le potenze necessarie per decifrare",
        "Il recupero del messaggio",
        "La composizione delle potenze",
        "Il primo ritorno di 7 e l’esponente comune 40",
        "La correttezza per i messaggi coprimi",
        "La cifratura come automorfismo degli invertibili",
        "Il messaggio 5 e l’ipotesi di coprimalità",
        "Il messaggio osservato nei due moduli primi",
        "Il teorema di Eulero per un modulo primo",
        "Il ciclo delle potenze di 5 modulo 11",
        "L’esponente 81 restituisce il resto 5 modulo 11",
        "Il resto zero modulo 5",
        "I due resti della potenza finale",
        "L’unico candidato fra 0 e 54",
        "La ricomposizione mediante i due fattori",
        "La correttezza per un messaggio arbitrario",
        "Il recupero di tutti i messaggi ammessi",
        "Un residuo descritto mediante due resti",
        "Le informazioni disponibili a ciascun partecipante",
        "Fattori del modulo e periodo del cifrato",
        "La primitiva RSA e lo schema di cifratura",
        "Due messaggi da verificare",
        "La verifica dei due messaggi",
        "Il periodo del cifrato",
        "Il cifrato come punto di partenza",
        "Una funzione costruita con dati pubblici",
        "Il primo ritorno a uno",
        "Dal ritorno a uno alla ripetizione del ciclo",
        "Messaggio e cifrato hanno lo stesso periodo",
        "Un esponente ricavato dal periodo",
        "Il calcolo classico dell’inverso",
        "Il recupero del messaggio",
        "L’identità che rende possibile la decifratura",
        "Decifrare un cifrato e ricostruire una chiave",
        "La ricerca del periodo basta a decifrare",
        "Il problema rimasto aperto",
        "La difficoltà della ricerca",
        "Una ripetizione priva di andamento regolare",
        "Le potenze e i loro resti",
        "Una potenza assegnata si calcola rapidamente",
        "Il costo va misurato nel numero di bit",
        "Due valori uguali rivelano una distanza utile",
        "Il limite dei procedimenti classici noti",
        "Da Simon alla periodicità degli interi",
        "Una descrizione adatta a riconoscere le ripetizioni",
        "La rappresentazione di Fourier",
        "Il periodo nella descrizione di una funzione",
        "La fondamentale e le armoniche",
        "I coefficienti della serie di Fourier",
        "La ricostruzione della curva dalle componenti",
        "Dalla curva a una successione finita",
        "Le oscillazioni come frecce nel piano",
        "Le frequenze ammesse su trentadue campioni",
        "Il coefficiente di una frequenza",
        "Una successione con un impulso ogni quattro passi",
        "Le frequenze compatibili si rafforzano",
        "La periodicità diventa una spaziatura nello spettro",
        "Una traslazione conserva i pesi delle frequenze",
        "Dalle quattro frequenze agli impulsi iniziali",
        "Il costo di uno spettro classico completo",
        "La ricerca quantistica del periodo",
        "La periodicità negli esponenti",
        "Un esempio con quattro resti",
        "La preparazione degli esponenti",
        "L’associazione fra esponenti e resti",
        "Gli esponenti associati al resto 2",
        "Una sovrapposizione di posizioni equidistanti",
        "Il limite di una misura immediata",
        "La trasformata di Fourier delle ampiezze",
        "Le fasi generate da un solo esponente",
        "Il contributo degli otto esponenti",
        "Una frequenza compatibile con il periodo",
        "Una frequenza cancellata dall’interferenza",
        "Le quattro uscite possibili",
        "L’indipendenza dal punto iniziale",
        "Il secondo registro può restare non misurato",
        "I picchi quando il periodo non divide il registro",
        "Dalla misura al messaggio",
        "Il significato del numero misurato",
        "Un denominatore ridotto può nascondere il periodo",
        "La dimensione dei registri nell’esempio RSA",
        "Picchi vicini ai multipli di una frequenza",
        "La misura 614 e una frazione vicina",
        "La precisione necessaria alla ricostruzione",
        "Le frazioni continue attraverso le divisioni",
        "Il denominatore 20 nei convergenti",
        "Il controllo aritmetico del candidato",
        "Informazioni complementari da misure diverse",
        "Verifica degli esiti e ripetizioni",
        "La probabilità di una misura utile",
        "L’esponente di decifrazione dal periodo",
        "Il recupero del messaggio 7",
        "Il procedimento completo prima del circuito",
        "La realizzazione del circuito",
        "I registri e le operazioni del circuito",
        "La preparazione degli esponenti",
        "Le potenze associate ai bit dell’esponente",
        "La moltiplicazione modulare reversibile",
        "I bit controllano le moltiplicazioni",
        "La pulizia dei registri di lavoro",
        "La QFT e le frazioni binarie",
        "La porta di fase e il suo controllo",
        "Il circuito della QFT su due qubit",
        "Lo stato uno attraverso la QFT",
        "L’estensione a tre qubit",
        "Il numero delle porte e il risultato disponibile",
        "Il calcolo completo sul cifrato tredici",
        "Le rotazioni molto piccole",
        "La QFT seguita immediatamente dalla misura",
        "Il periodo e i fattori",
        "Una base scelta per cercare i fattori",
        "Il resto a metà del ciclo",
        "I due massimi comuni divisori",
        "Le condizioni del mezzo periodo",
        "La chiave ricostruita dai fattori",
        "Indicazioni di lettura",
        "Fonti sul costo computazionale"
      ],
      "capitoli": [
        {
          "inizio": 4,
          "titolo": "Il problema di Shor",
          "codice": "01"
        },
        {
          "inizio": 15,
          "titolo": "Divisori e coprimalità",
          "codice": "02"
        },
        {
          "inizio": 34,
          "titolo": "Congruenze e inversi",
          "codice": "03"
        },
        {
          "inizio": 57,
          "titolo": "Potenze e ordine",
          "codice": "04"
        },
        {
          "inizio": 82,
          "titolo": "La costruzione di RSA",
          "codice": "05"
        },
        {
          "inizio": 115,
          "titolo": "Il periodo del cifrato",
          "codice": "06"
        },
        {
          "inizio": 128,
          "titolo": "La difficoltà della ricerca",
          "codice": "07"
        },
        {
          "inizio": 137,
          "titolo": "La rappresentazione di Fourier",
          "codice": "08"
        },
        {
          "inizio": 152,
          "titolo": "La ricerca quantistica del periodo",
          "codice": "09"
        },
        {
          "inizio": 169,
          "titolo": "Dalla misura al messaggio",
          "codice": "10"
        },
        {
          "inizio": 185,
          "titolo": "La realizzazione del circuito",
          "codice": "11"
        },
        {
          "inizio": 201,
          "titolo": "Il periodo e i fattori",
          "codice": "A"
        }
      ],
      "titoloIndice": "Indice degli 11 capitoli e dell’appendice",
      "ultimaVoce": "Fonti sul costo computazionale"
    },
    {
      "numero": 6,
      "titolo": "Ricerca di Grover",
      "introduzione": "L’oracolo inverte il segno delle ampiezze associate alle soluzioni e il diffusore riflette tutte le ampiezze rispetto alla loro media. Per una soluzione su quattro basta una sola iterazione. Con due soluzioni su otto il rapporto è lo stesso e la seconda iterazione riduce la probabilità di successo da uno a un quarto.",
      "pdf": "Slide/Modulo_06/Modulo_06.pdf",
      "inglese": {
        "titolo": "Grover’s algorithm",
        "pdf": "Slide/Modulo_06/Modulo_06_en.pdf",
        "parti": [
          "Search, states and oracles",
          "Four and eight candidates",
          "The geometry of Grover’s algorithm",
          "Circuits and ancillas",
          "Multiple solutions and amplification",
          "Cost and exercises"
        ],
        "lezioni": {
          "M6.01": {
            "titolo": "Search, predicates and data access",
            "verifica": [
              "One of eight candidates is valid. How likely are you to find it in two uniform draws with and without replacement?",
              "With replacement, two failures have probability (7/8)², giving success probability 1 − 49/64 = 15/64. Without replacement, after one failure six of the seven remaining candidates are invalid. This gives 1 − (7/8)(6/7) = 1/4."
            ]
          },
          "M6.02": {
            "titolo": "States, normalization and probability",
            "verifica": [
              "Check the normalization of the state with amplitudes −3/5 and 4/5. Reverse the sign of the first amplitude and compare the probabilities of reading 0 before and after a Hadamard gate.",
              "In both cases 9/25 + 16/25 = 1. In the computational basis P(0) = 9/25. After H we add the amplitudes before taking the squared magnitude. The negative sign gives (−3 + 4)²/50 = 1/50 and the positive sign gives (3 + 4)²/50 = 49/50."
            ]
          },
          "M6.03": {
            "titolo": "Reversible oracles and phase",
            "verifica": [
              "An XOR oracle receives x with f(x) = 1. What happens to a target in |−⟩ or |+⟩?",
              "XOR with 1 swaps |0⟩ and |1⟩. This reverses the sign of |−⟩ and leaves |+⟩ unchanged. With |−⟩ the sign distinguishes valid components in a superposition of inputs."
            ]
          },
          "M6.04": {
            "titolo": "Searching among four candidates",
            "verifica": [
              "Only 11 is valid among four candidates. Find the amplitudes after the first diffusion step.",
              "After marking they are 1/2, 1/2, 1/2, −1/2 with mean 1/4. Subtracting each from twice the mean gives 0, 0, 0, 1. Measurement returns 11 with certainty."
            ]
          },
          "M6.05": {
            "titolo": "Searching among eight candidates",
            "verifica": [
              "Only 101 is valid among eight candidates. Its amplitude is 11/(8√2) after two iterations and 13/(16√2) after three. Should you run the third iteration?",
              "The squared magnitudes are 121/128 and 169/512. With a common denominator these are 484/512 and 169/512. The third iteration lowers success probability by 315/512."
            ]
          },
          "M6.06": {
            "titolo": "Reflections and subspaces",
            "verifica": [
              "P is an orthogonal projector. Why do two applications of R = 2P − I restore the initial state?",
              "Expanding gives R² = 4P² − 4P + I. Since P² = P, the first two terms cancel. The component orthogonal to the range of P changes sign twice."
            ]
          },
          "M6.07": {
            "titolo": "Rotation and the first maximum",
            "verifica": [
              "The initial angle is θ and each iteration adds 2θ. How do you locate the first maximum of the success probability?",
              "After k iterations the angle is (2k + 1)θ. The first direction of certain success is π/2. For 0 < θ < π/2 the continuous value is k = π/(4θ) − 1/2. Compare the adjacent integers. For one solution in eight this gives about 1.67, so choose 2."
            ]
          },
          "M6.08": {
            "titolo": "Constructing the diffuser and the oracle",
            "verifica": [
              "Does H X MCZ X H, with H and X applied to all wires, implement D or −D?",
              "MCZ reverses the sign of the all-ones string. The X gates move the sign change to the all-zeros string. The Hadamards yield I − 2|s⟩⟨s| = −D. The sign is global when the block acts on the entire state but can become relative in a controlled circuit."
            ]
          },
          "M6.09": {
            "titolo": "Compound predicates and uncomputation",
            "verifica": [
              "Which strings satisfy (x₂ ⊕ x₁) ∧ x₀? Why uncompute the ancillas after marking?",
              "We need x₀ = 1 and distinct upper bits, giving 011 and 101. Uncomputation restores the same ancilla state for all inputs, preserving the relative phases needed for interference in the candidate register."
            ]
          },
          "M6.10": {
            "titolo": "Multiple solutions and limiting cases",
            "verifica": [
              "Six of eight candidates are valid. How does the first iteration affect the success probability?",
              "Initially it is 6/8 = 3/4. With c = 1/√8, the mean after marking is (2c − 6c)/8 = −c/2. Diffusion gives each solution amplitude −c − (−c) = 0. Success probability falls to zero."
            ]
          },
          "M6.11": {
            "titolo": "An unknown number of solutions and restarts",
            "verifica": [
              "With one solution among eight, choose k uniformly from 0, 1, 2 and 3. What is the success probability per attempt?",
              "The mean is (1/8 + 25/32 + 121/128 + 169/512)/4 = (64 + 400 + 484 + 169)/2048 = 1117/2048. A single failure is possible even with a solution, so it leaves the existence question open."
            ]
          },
          "M6.12": {
            "titolo": "Amplification with general state preparation",
            "verifica": [
              "A preparation assigns weights 1/20 and 3/20 to two solutions. What is the initial success probability, and how are successful outcomes distributed?",
              "The total weight is 4/20 = 1/5. Dividing by 1/5 gives 1/4 and 3/4. Ideal amplification preserves the direction of the valid component and thus these proportions whenever success has positive probability."
            ]
          },
          "M6.13": {
            "titolo": "Search costs and bounds",
            "verifica": [
              "Each attempt uses two search queries and one verification query. With success probability 121/128, how many queries do you expect until first success?",
              "With independent restarts the expected number of attempts is the reciprocal 128/121. The expected cost is 3 × 128/121 = 384/121 queries, about 3.17."
            ]
          },
          "M6.14": {
            "titolo": "Review and final exercises",
            "verifica": [
              "Computing the predicate costs 120 gates and reversing it costs another 120. Marking costs one gate, diffusion 40 and initial preparation 10. What is the cost of three iterations?",
              "Each oracle costs 120 + 1 + 120 = 241 gates. Diffusion brings this to 281 per iteration. Preparation occurs once, giving 10 + 3 × 281 = 853 gates."
            ]
          }
        },
        "introduzione": "The oracle reverses the sign of the solution amplitudes and the diffuser reflects all amplitudes about their mean. With one solution among four candidates, one iteration suffices. Two solutions among eight give the same ratio, and a second iteration reduces the success probability from one to one quarter."
      },
      "pagine": 253,
      "edizione": "Ars Computandi Quantica",
      "lezioni": [
        {
          "id": "M6.01",
          "titolo": "Ricerca, predicato e accesso ai dati",
          "da": 1,
          "a": 20,
          "letture": [
            "msearch",
            "oracle"
          ],
          "approfondimenti": [
            "data"
          ]
        },
        {
          "id": "M6.02",
          "titolo": "Stati, normalizzazione e probabilità",
          "da": 21,
          "a": 41,
          "letture": [
            "mq",
            "mb"
          ],
          "approfondimenti": [
            "many"
          ]
        },
        {
          "id": "M6.03",
          "titolo": "Oracoli reversibili e fase",
          "da": 42,
          "a": 60,
          "letture": [
            "oracle"
          ],
          "approfondimenti": [
            "maux"
          ]
        },
        {
          "id": "M6.04",
          "titolo": "Ricerca fra quattro candidati",
          "da": 61,
          "a": 77,
          "letture": [
            "mf"
          ],
          "approfondimenti": [
            "iter"
          ]
        },
        {
          "id": "M6.05",
          "titolo": "Ricerca fra otto candidati",
          "da": 78,
          "a": 96,
          "letture": [],
          "approfondimenti": [
            "mi",
            "iter"
          ]
        },
        {
          "id": "M6.06",
          "titolo": "Riflessioni e sottospazi",
          "da": 97,
          "a": 122,
          "letture": [
            "plane"
          ],
          "approfondimenti": [
            "adj"
          ]
        },
        {
          "id": "M6.07",
          "titolo": "Rotazione e primo massimo",
          "da": 123,
          "a": 145,
          "letture": [
            "mi",
            "plane"
          ],
          "approfondimenti": [
            "perf"
          ]
        },
        {
          "id": "M6.08",
          "titolo": "Costruzione del diffusore e dell’oracolo",
          "da": 146,
          "a": 160,
          "letture": [
            "mw",
            "iter"
          ],
          "approfondimenti": [
            "ctrl"
          ]
        },
        {
          "id": "M6.09",
          "titolo": "Predicato composto e ripristino",
          "da": 161,
          "a": 174,
          "letture": [
            "maux"
          ],
          "approfondimenti": [
            "rev"
          ]
        },
        {
          "id": "M6.10",
          "titolo": "Più soluzioni e casi limite",
          "da": 175,
          "a": 191,
          "letture": [
            "mm",
            "perf"
          ],
          "approfondimenti": []
        },
        {
          "id": "M6.11",
          "titolo": "Numero di soluzioni ignoto e riavvii",
          "da": 192,
          "a": 209,
          "letture": [],
          "approfondimenti": [
            "count",
            "perf"
          ]
        },
        {
          "id": "M6.12",
          "titolo": "Amplificazione con preparazione generale",
          "da": 210,
          "a": 229,
          "letture": [],
          "approfondimenti": [
            "plane",
            "mi"
          ]
        },
        {
          "id": "M6.13",
          "titolo": "Costo della ricerca e limiti",
          "da": 230,
          "a": 244,
          "letture": [
            "data",
            "optimal"
          ],
          "approfondimenti": [
            "cost"
          ]
        },
        {
          "id": "M6.14",
          "titolo": "Verifiche ed esercizi conclusivi",
          "da": 245,
          "a": 253,
          "letture": [],
          "approfondimenti": [
            "perf",
            "black"
          ]
        }
      ],
      "parti": [
        {
          "inizio": 1,
          "titolo": "Ricerca, stati e oracoli",
          "codice": "01",
          "etichetta": "CAPITOLI 01–03"
        },
        {
          "inizio": 61,
          "titolo": "Quattro e otto candidati",
          "codice": "02",
          "etichetta": "CAPITOLI 04–05"
        },
        {
          "inizio": 97,
          "titolo": "La geometria di Grover",
          "codice": "03",
          "etichetta": "CAPITOLI 06–07"
        },
        {
          "inizio": 146,
          "titolo": "Circuiti e ausiliari",
          "codice": "04",
          "etichetta": "CAPITOLO 08"
        },
        {
          "inizio": 175,
          "titolo": "Più soluzioni e amplificazione",
          "codice": "05",
          "etichetta": "CAPITOLI 09–11"
        },
        {
          "inizio": 230,
          "titolo": "Costo ed esercizi",
          "codice": "06",
          "etichetta": "CAPITOLO 12"
        }
      ],
      "titoli": [
        "L’algoritmo di Grover",
        "Indice dei capitoli 01–06",
        "Indice dei capitoli 07–12",
        "Il problema della ricerca",
        "La ricerca di un candidato valido",
        "Periodicità e ricerca senza struttura",
        "Il predicato che riconosce le soluzioni",
        "La codifica binaria dei candidati",
        "Il numero dei candidati validi",
        "Il modello a oracolo",
        "La probabilità di successo di un singolo tentativo",
        "Le verifiche senza ripetizioni",
        "La probabilità dopo una risposta negativa",
        "Tentativi indipendenti con reinserimento",
        "Due soluzioni nel confronto classico",
        "Il numero medio di verifiche",
        "Il costo di un’interrogazione",
        "Il verificatore e i dati",
        "La probabilità iniziale di successo",
        "Quattro controlli su sedici candidati",
        "Stati e probabilità",
        "Le etichette degli stati di un registro",
        "Gli stati di base come vettori",
        "Le ampiezze di una sovrapposizione",
        "La normalizzazione delle ampiezze",
        "Due esiti con probabilità diverse",
        "Il segno di un’ampiezza",
        "Le ampiezze complesse",
        "L’azione lineare di una porta",
        "La fase comune a tutto lo stato",
        "La porta Hadamard sui due stati di base",
        "Hadamard come somma e differenza",
        "La cancellazione dell’uscita uno",
        "La cancellazione dell’uscita zero",
        "Due qubit preparati separatamente",
        "La preparazione uniforme di quattro etichette",
        "La preparazione uniforme di otto etichette",
        "La sovrapposizione uniforme su un registro",
        "La misura prima dell’amplificazione",
        "Ripetere la preparazione o la misura",
        "Il controllo di uno stato a quattro componenti",
        "Oracoli reversibili",
        "La verifica come operazione reversibile",
        "Lo XOR come aggiornamento reversibile",
        "Il registro dei candidati e il qubit ausiliario",
        "La definizione dell’oracolo XOR",
        "La verifica con l’ausiliario inizialmente a zero",
        "L’inversa dell’oracolo XOR",
        "La verifica di una sovrapposizione uniforme",
        "La misura del risultato della verifica",
        "La porta che scambia zero e uno",
        "Lo stato meno come autostato di X",
        "L’azione di X sullo stato più",
        "L’ausiliario per un candidato rifiutato",
        "L’ausiliario per un candidato accettato",
        "Il fattore ausiliario comune alla sovrapposizione",
        "L’oracolo che cambia il segno delle soluzioni",
        "Le probabilità subito dopo la marcatura",
        "Due marcature consecutive si annullano",
        "La marcatura di uno stato non uniforme",
        "Quattro candidati",
        "Una soluzione fra quattro candidati",
        "Le quattro ampiezze iniziali",
        "Il segno del bersaglio dopo l’oracolo",
        "La media di una lista di ampiezze",
        "La media dopo la marcatura",
        "La riflessione rispetto alla media",
        "Le quattro ampiezze dopo la diffusione",
        "La misura dopo un’iterazione",
        "Un diffusore uguale per ogni bersaglio",
        "L’ordine delle due operazioni",
        "Effetto dell’inversione fra oracolo e diffusore",
        "Lo stato dopo due iterazioni",
        "Il ritorno a uno stato uniforme",
        "Esercizio su un bersaglio diverso",
        "Soluzione dell’esercizio sul bersaglio 01",
        "La media delle ampiezze e quella delle probabilità",
        "Otto candidati",
        "La ricerca del candidato 101",
        "La normalizzazione su otto componenti",
        "La media alla prima marcatura",
        "Le ampiezze dopo la prima iterazione",
        "La probabilità dopo la prima iterazione",
        "La media dopo la seconda marcatura",
        "L’origine delle ampiezze negative",
        "La probabilità dopo due iterazioni",
        "La media dopo la terza marcatura",
        "Le ampiezze dopo la terza iterazione",
        "Il calo della probabilità di successo",
        "Il confronto fra le prime iterazioni",
        "La probabilità in funzione delle iterazioni",
        "Lo stato prodotto da una misura intermedia",
        "La probabilità con la misura intermedia",
        "La verifica del risultato e un nuovo tentativo",
        "Esercizio su sedici candidati",
        "Soluzione dell’esercizio su sedici candidati",
        "Riflessioni e sottospazi",
        "Le ampiezze come coordinate di un vettore",
        "Il prodotto scalare fra vettori reali",
        "Il prodotto scalare con ampiezze complesse",
        "Una direzione rappresentata da un vettore unitario",
        "La componente lungo una direzione",
        "La proiezione su una direzione obliqua",
        "La parte perpendicolare alla proiezione",
        "La notazione della proiezione",
        "La matrice di un proiettore",
        "Proiettare due volte sulla stessa direzione",
        "La riflessione conserva una parte e inverte l’altra",
        "Una riflessione calcolata nel piano",
        "Due riflessioni uguali restituiscono l’ingresso",
        "L’operatore aggiunto",
        "La condizione di unitarietà",
        "La riflessione è un operatore unitario",
        "La proiezione lungo lo stato uniforme",
        "Il diffusore come riflessione",
        "La matrice del diffusore su quattro candidati",
        "La scomposizione del primo esempio",
        "Le due azioni del diffusore",
        "La riflessione realizzata dall’oracolo",
        "La composizione delle due riflessioni",
        "Esercizio sulla riflessione lungo una diagonale",
        "Soluzione della riflessione lungo una diagonale",
        "La rotazione di Grover",
        "I due insiemi di candidati",
        "Lo stato uniforme delle soluzioni",
        "Lo stato uniforme dei candidati non validi",
        "Due direzioni ortogonali",
        "Le due componenti dello stato iniziale",
        "Una coordinata per sette ampiezze",
        "L’evoluzione rimane nello stesso piano",
        "Le coordinate sul cerchio unitario",
        "Gradi e radianti",
        "L’angolo della preparazione uniforme",
        "La riflessione prodotta dall’oracolo",
        "La riflessione rispetto allo stato iniziale",
        "Due riflessioni producono una rotazione",
        "La matrice dell’iterazione nel piano",
        "Lo stato dopo k iterazioni",
        "La probabilità di misurare una soluzione",
        "Il primo massimo per quattro candidati",
        "Gli angoli dell’esempio su otto candidati",
        "Le ampiezze negative oltre l’asse verticale",
        "Il primo massimo della curva continua",
        "L’arrotondamento e la probabilità garantita",
        "Due iterazioni per una soluzione fra otto candidati",
        "Circuiti e ausiliari",
        "L’ordine dei fili e delle operazioni",
        "Le porte X e Z",
        "La preparazione con Hadamard",
        "La negazione controllata",
        "La porta Toffoli e la congiunzione",
        "La fase controllata su tutti i bit",
        "L’oracolo per il bersaglio 11",
        "La marcatura della stringa 101",
        "Il verificatore come descrizione del problema",
        "La riflessione rispetto al registro azzerato",
        "La marcatura dello zero e il suo segno",
        "Il segno globale del diffusore",
        "Il segno globale nelle iterazioni ordinarie",
        "Il segno diventa relativo sotto controllo",
        "Un predicato composto da XOR e AND",
        "Il predicato quando il primo bit vale zero",
        "Il predicato quando il primo bit vale uno",
        "Il calcolo reversibile dello XOR",
        "Il calcolo reversibile del predicato",
        "La fase applicata al qubit di esito",
        "Il ripristino dei due ausiliari",
        "Lo stato dei registri per il candidato 101",
        "Il ripristino vale per tutta la sovrapposizione",
        "Un ausiliario può impedire l’interferenza",
        "L’inversa ricostruisce l’interferenza",
        "I contributi separati dagli ausiliari",
        "La misura con gli ausiliari ancora correlati",
        "Il circuito della ricerca e la verifica finale",
        "Più soluzioni",
        "La ricerca di una qualunque soluzione",
        "Le due soluzioni del predicato su tre bit",
        "La prima iterazione con due soluzioni",
        "Successo certo con due esiti possibili",
        "Una seconda iterazione riduce il successo",
        "La ricorrenza per le due ampiezze",
        "Tre soluzioni fra sedici candidati",
        "Il conteggio delle probabilità nei due gruppi",
        "La distribuzione fra le soluzioni",
        "Il caso con metà dei candidati validi",
        "Un predicato senza soluzioni",
        "Un predicato soddisfatto da ogni candidato",
        "Sei soluzioni fra otto candidati",
        "La ricerca di tutte le soluzioni",
        "Esercizio con due soluzioni fra sedici candidati",
        "Soluzione dell’esercizio con due candidati validi",
        "Il numero di soluzioni ignoto",
        "La ricerca senza conoscere il numero di soluzioni",
        "La durata della ricerca al variare di M",
        "Un tentativo con un numero casuale di iterazioni",
        "La probabilità media di un tentativo",
        "Quattro durate nel problema su otto candidati",
        "La media espressa attraverso l’angolo iniziale",
        "La cancellazione dei termini interni",
        "Una finestra sufficientemente ampia",
        "La finestra adattiva e il numero delle scelte",
        "La scelta casuale del numero di iterazioni",
        "La crescita della finestra per otto candidati",
        "Un test iniziale per le soluzioni frequenti",
        "Costo medio della ricerca con finestre crescenti",
        "I fallimenti e l’assenza di soluzioni",
        "Il controllo della probabilità di fallimento",
        "Esercizio sulla scelta casuale della durata",
        "Il costo medio con i riavvii",
        "Amplificazione di ampiezza",
        "Una preparazione iniziale diversa da Hadamard",
        "Una soluzione con probabilità un sedicesimo",
        "Ripetere la preparazione e verificare il risultato",
        "Le due componenti della preparazione",
        "L’inverso del circuito di preparazione",
        "La riflessione rispetto allo stato preparato",
        "La verifica algebrica della riflessione",
        "L’iterazione rispetto alla preparazione scelta",
        "Un successo iniziale di un quarto",
        "Le probabilità per una preparazione non uniforme",
        "Due soluzioni con pesi iniziali differenti",
        "La distribuzione condizionata al successo",
        "La distribuzione dopo una iterazione",
        "Una soluzione priva di peso iniziale",
        "Il ruolo dei registri di lavoro nella preparazione",
        "Il numero di usi della preparazione e del suo inverso",
        "La preparazione generale con successo ignoto",
        "Esercizio sulla probabilità delle singole soluzioni",
        "Le probabilità dei due esiti validi",
        "Costo e uso dell’algoritmo",
        "I dati necessari alla ricerca",
        "Numero di iterazioni per un numero noto di soluzioni",
        "La preparazione, le iterazioni e la verifica",
        "Un’esecuzione completa per otto candidati",
        "Due tentativi e la probabilità di insuccesso",
        "Il costo medio fino a una soluzione verificata",
        "L’unità di costo nel modello a oracolo",
        "La dipendenza dalla radice quadrata",
        "Una soluzione fra circa un milione di candidati",
        "La crescita rispetto al numero di bit",
        "Dieci candidati in un registro da quattro qubit",
        "L’ottimalità nel modello a oracolo",
        "Il costo delle porte del verificatore",
        "L’accesso ai dati del problema",
        "Probabilità teoriche e frequenze osservate",
        "Tre modelli di accesso alla funzione",
        "Esercizio su una soluzione fra sedici candidati",
        "Tre iterazioni e verifica finale",
        "Esercizio sul costo della realizzazione reversibile",
        "Il costo delle porte per tre iterazioni",
        "Le condizioni per una ricerca efficace",
        "Riferimenti per la ricerca e la sua interpretazione",
        "Riferimenti per le estensioni e i limiti di costo"
      ],
      "capitoli": [
        {
          "inizio": 4,
          "titolo": "Il problema della ricerca",
          "codice": "01"
        },
        {
          "inizio": 21,
          "titolo": "Stati e probabilità",
          "codice": "02"
        },
        {
          "inizio": 42,
          "titolo": "Oracoli reversibili",
          "codice": "03"
        },
        {
          "inizio": 61,
          "titolo": "Quattro candidati",
          "codice": "04"
        },
        {
          "inizio": 78,
          "titolo": "Otto candidati",
          "codice": "05"
        },
        {
          "inizio": 97,
          "titolo": "Riflessioni e sottospazi",
          "codice": "06"
        },
        {
          "inizio": 123,
          "titolo": "La rotazione di Grover",
          "codice": "07"
        },
        {
          "inizio": 146,
          "titolo": "Circuiti e ausiliari",
          "codice": "08"
        },
        {
          "inizio": 175,
          "titolo": "Più soluzioni",
          "codice": "09"
        },
        {
          "inizio": 192,
          "titolo": "Il numero di soluzioni ignoto",
          "codice": "10"
        },
        {
          "inizio": 210,
          "titolo": "Amplificazione di ampiezza",
          "codice": "11"
        },
        {
          "inizio": 230,
          "titolo": "Costo e uso dell’algoritmo",
          "codice": "12"
        }
      ],
      "titoloIndice": "Indice dei 12 capitoli",
      "ultimaVoce": "Riferimenti per le estensioni e i limiti di costo"
    },
    {
      "numero": 7,
      "titolo": "Protocolli e correzione degli errori",
      "introduzione": "In BB84 Alice e Bob confrontano le basi di misura. Nella codifica superdensa, una coppia di Bell condivisa permette a Bob di distinguere quattro messaggi dopo aver ricevuto un solo qubit. Nei codici di correzione, le parità misurate sugli ausiliari individuano l’errore previsto dal modello senza rivelare le ampiezze logiche.",
      "pdf": "Slide/Modulo_07/Modulo_07.pdf",
      "inglese": {
        "titolo": "Quantum protocols",
        "pdf": "Slide/Modulo_07/Modulo_07_en.pdf",
        "parti": [
          "Registers, gates and measurements",
          "BB84 and key distribution",
          "QKD in networks",
          "Superdense coding",
          "Parity, noise and syndromes",
          "Codes and logical operations"
        ],
        "lezioni": {
          "M7.01": {
            "titolo": "Registers, two bases and Bell states",
            "verifica": [
              "Apply H to the first qubit and then CNOT from the first to the second. Which Bell state results from input 10?",
              "H sends |10⟩ to (|00⟩ − |10⟩)/√2. CNOT preserves the first term and sends |10⟩ to |11⟩. The result is (|00⟩ − |11⟩)/√2. The inverse circuit recovers 10."
            ]
          },
          "M7.02": {
            "titolo": "Shared keys and the one-time pad",
            "verifica": [
              "Two eight-bit messages and one twelve-bit message use a one-time pad. How many key bits are required?",
              "Each message bit consumes a fresh uniform key bit. Encryption alone requires 8 + 8 + 12 = 28 secret bits, independent of one another and of the messages."
            ]
          },
          "M7.03": {
            "titolo": "BB84, bases and sifting",
            "verifica": [
              "In the table on page 19, which bits remain after publicly comparing positions 3 and 8?",
              "The bases agree at positions 2, 3, 5 and 8, yielding 1010. Removing the disclosed bits at positions 3 and 8 leaves the two ones at positions 2 and 5. This candidate sequence still requires a security assessment."
            ]
          },
          "M7.04": {
            "titolo": "Disturbance and sampling",
            "verifica": [
              "With independent errors and disagreement probability 1/4, how likely is at least one disagreement in ten comparisons?",
              "Ten agreements have probability (3/4)¹⁰ ≈ 0.05631. The complement is about 0.94369, or 94.37%. The result depends on the model and sample size."
            ]
          },
          "M7.05": {
            "titolo": "The entangled-pair version",
            "verifica": [
              "Alice and Bob share (|00⟩ + |11⟩)/√2 and both measure in the Hadamard basis. Find all four probabilities.",
              "H ⊗ H preserves the pair. Outcomes 00 and 11 have amplitude 1/√2, while 01 and 10 have zero amplitude. The probabilities are 1/2, 0, 0, 1/2 in order 00, 01, 10, 11."
            ]
          },
          "M7.06": {
            "titolo": "QKD in a communication network",
            "verifica": [
              "A network uses a distinct secret for each pair of sites. How many secrets do six sites need? What if one more joins?",
              "Each site has five partners. Dividing by two to count each pair once gives 6 × 5/2 = 15. The seventh site adds six pairs, bringing the total to 21."
            ]
          },
          "M7.07": {
            "titolo": "Losses, networks and operational constraints",
            "verifica": [
              "A network connects A and B through two links and a trusted node T. Does checking only A and B establish confidentiality along the entire path?",
              "T also handles the A–T and T–B link keys. The assessment must include key storage and access control at the intermediate site. Link availability requires a separate check."
            ]
          },
          "M7.08": {
            "titolo": "Superdense coding",
            "verifica": [
              "Alice wants to send 01 using the pair on page 49. What does she do and what does Bob measure?",
              "The second bit is 1 and the first is 0, so Alice applies only X to qubit a. The pair becomes (|01⟩ + |10⟩)/√2. Bob’s CNOT gives |+⟩|1⟩ and H on the first qubit yields |01⟩."
            ]
          },
          "M7.09": {
            "titolo": "Local states, joint states and information",
            "verifica": [
              "Two identical, unbiased classical bits and a Bell pair have the same local entropy. Find the conditional entropy in each case.",
              "Both have S(B) = 1 bit. The classical mixture has joint entropy 1 bit, so S(A|B) = 0. The pure Bell pair has joint entropy 0, so S(A|B) = −1 bit."
            ]
          },
          "M7.10": {
            "titolo": "Three-qubit encoding and parity",
            "verifica": [
              "The syndrome is 11. Which correction does the three-qubit code apply assuming at most one bit flip?",
              "Both adjacent pairs have odd parity. Only qubit 1 belongs to both checks. X₁ restores 010 to 000 and 101 to 111 while preserving both coefficients."
            ]
          },
          "M7.11": {
            "titolo": "Phase errors, combined errors and continuous errors",
            "verifica": [
              "For the rotation on page 71 with ε = π/6, which syndromes occur and with what probabilities?",
              "The identity branch has weight cos²(π/6) = 3/4 and gives 00. The X₁ branch has weight sin²(π/6) = 1/4 and gives 11. The weights sum to 1. Apply X₁ in the second branch."
            ]
          },
          "M7.12": {
            "titolo": "Check observables and syndromes",
            "verifica": [
              "A check S satisfies S² = I and S|ψ⟩ = −|ψ⟩. What are the two measurement probabilities?",
              "Applying (I + S)/2 gives the zero vector, while (I − S)/2 returns |ψ⟩. Outcomes 0 and 1 have probabilities 0 and 1 respectively. Normalize only the branch of positive probability."
            ]
          },
          "M7.13": {
            "titolo": "The five-qubit code",
            "verifica": [
              "In the five-qubit code, Y₂ anticommutes with M₀, M₁ and M₃ and commutes with M₂. What is the syndrome? Which gate exactly restores the state?",
              "In order M₀, M₁, M₂, M₃ we read 1101. This module uses Y = ZX, so its inverse is XZ. The product (X₂Z₂)(Z₂X₂) equals I."
            ]
          },
          "M7.14": {
            "titolo": "The Steane code and logical codewords",
            "verifica": [
              "The Steane code gives sM = 110 and sN = 000. Which single error is consistent with these readings?",
              "Column 110 identifies qubit 5. Only X-type checks fire, revealing the phase flip Z₅. Applying Z₅ again restores the state."
            ]
          },
          "M7.15": {
            "titolo": "Encoding and logical operations",
            "verifica": [
              "How does applying Z to every qubit of the seven-qubit Steane code affect α|0L⟩ + β|1L⟩?",
              "A label of weight w acquires the factor (−1)ʷ. The first codeword has even-weight labels and the second has odd-weight labels. The result is α|0L⟩ − β|1L⟩."
            ]
          },
          "M7.16": {
            "titolo": "Error propagation and ancilla reset",
            "verifica": [
              "A CNOT has control a and target b. Which operation after the gate is equivalent to Z on b before it?",
              "For |x,y⟩ the initial factor is (−1)ʸ. The output bits are x and x ⊕ y. Applying Z to both gives the same sign since x ⊕ (x ⊕ y) = y. The equivalent operation is ZₐZᵦ."
            ]
          },
          "M7.17": {
            "titolo": "The nine-qubit code",
            "verifica": [
              "Why can Z₀ correct a Z₁ error in the first block of the nine-qubit code?",
              "The product Z₀Z₁ stabilizes the code, so Z₀Z₁|ψL⟩ = |ψL⟩ for every logical codeword. The two phase flips in the same block act equivalently on the code space."
            ]
          },
          "M7.18": {
            "titolo": "Comparing the codes",
            "verifica": [
              "How many physical qubits per codeword and how many checks does each of the four codes use?",
              "The repetition code uses 3 qubits and 2 checks. The five-qubit, Steane and nine-qubit codes use 5 and 4, 7 and 6, and 9 and 8 respectively. The first corrects a single bit flip. The other three correct an arbitrary single-qubit error. Count ancillas separately."
            ]
          }
        },
        "introduzione": "In BB84 Alice and Bob compare measurement bases. In superdense coding, a shared Bell pair lets Bob distinguish four messages after receiving just one qubit. In error correction, parity measurements on the ancillas identify the error assumed by the model without revealing the logical amplitudes."
      },
      "pagine": 100,
      "edizione": "Ars Computandi Quantica",
      "lezioni": [
        {
          "id": "M7.01",
          "titolo": "Registri, due basi e stati di Bell",
          "da": 1,
          "a": 9,
          "letture": [
            "mbell",
            "base"
          ],
          "approfondimenti": [
            "bell"
          ]
        },
        {
          "id": "M7.02",
          "titolo": "Chiave condivisa e cifratura monouso",
          "da": 10,
          "a": 13,
          "letture": [
            "pad",
            "mkey"
          ],
          "approfondimenti": []
        },
        {
          "id": "M7.03",
          "titolo": "BB84, basi e selezione delle misure",
          "da": 14,
          "a": 20,
          "letture": [
            "gBB",
            "mBB"
          ],
          "approfondimenti": [
            "qkd"
          ]
        },
        {
          "id": "M7.04",
          "titolo": "Disturbo e campionamento",
          "da": 21,
          "a": 26,
          "letture": [
            "mBB",
            "qkd"
          ],
          "approfondimenti": [
            "gBB"
          ]
        },
        {
          "id": "M7.05",
          "titolo": "Versione con coppie entangled",
          "da": 27,
          "a": 28,
          "letture": [
            "hkey"
          ],
          "approfondimenti": [
            "gek",
            "mkey"
          ]
        },
        {
          "id": "M7.06",
          "titolo": "QKD in una rete di comunicazione",
          "da": 29,
          "a": 36,
          "letture": [],
          "approfondimenti": [
            "qkd",
            "priv"
          ]
        },
        {
          "id": "M7.07",
          "titolo": "Perdite, reti e vincoli operativi",
          "da": 37,
          "a": 45,
          "letture": [],
          "approfondimenti": []
        },
        {
          "id": "M7.08",
          "titolo": "Codifica superdensa",
          "da": 46,
          "a": 50,
          "letture": [
            "mdense",
            "dense"
          ],
          "approfondimenti": [
            "mbell"
          ]
        },
        {
          "id": "M7.09",
          "titolo": "Stato locale, stato congiunto e informazione",
          "da": 51,
          "a": 56,
          "letture": [
            "red"
          ],
          "approfondimenti": [
            "vne",
            "gv"
          ]
        },
        {
          "id": "M7.10",
          "titolo": "Codifica a tre qubit e parità",
          "da": 57,
          "a": 67,
          "letture": [
            "mthree",
            "three"
          ],
          "approfondimenti": []
        },
        {
          "id": "M7.11",
          "titolo": "Errore di fase, errore combinato ed errore continuo",
          "da": 68,
          "a": 72,
          "letture": [
            "zflip",
            "discrete"
          ],
          "approfondimenti": [
            "merr"
          ]
        },
        {
          "id": "M7.12",
          "titolo": "Osservabili di controllo e sindromi",
          "da": 73,
          "a": 76,
          "letture": [
            "msyn",
            "sm"
          ],
          "approfondimenti": [
            "ham"
          ]
        },
        {
          "id": "M7.13",
          "titolo": "Codice a cinque qubit",
          "da": 77,
          "a": 82,
          "letture": [
            "mfive",
            "mfe"
          ],
          "approfondimenti": [
            "codes"
          ]
        },
        {
          "id": "M7.14",
          "titolo": "Steane e parole logiche",
          "da": 83,
          "a": 88,
          "letture": [
            "mseven",
            "css"
          ],
          "approfondimenti": [
            "codes"
          ]
        },
        {
          "id": "M7.15",
          "titolo": "Codifica e operazioni logiche",
          "da": 89,
          "a": 93,
          "letture": [
            "mse",
            "mlog"
          ],
          "approfondimenti": [
            "mo"
          ]
        },
        {
          "id": "M7.16",
          "titolo": "Propagazione e ripristino degli ausiliari",
          "da": 94,
          "a": 95,
          "letture": [],
          "approfondimenti": [
            "fault",
            "maux"
          ]
        },
        {
          "id": "M7.17",
          "titolo": "Codice a nove qubit",
          "da": 96,
          "a": 97,
          "letture": [
            "mn",
            "nine"
          ],
          "approfondimenti": []
        },
        {
          "id": "M7.18",
          "titolo": "Confronto dei codici e chiusura",
          "da": 98,
          "a": 100,
          "letture": [],
          "approfondimenti": [
            "codes",
            "mn"
          ]
        }
      ],
      "parti": [
        {
          "inizio": 1,
          "titolo": "Registri, porte e misure",
          "codice": "00",
          "etichetta": "PREREQUISITI"
        },
        {
          "inizio": 10,
          "titolo": "BB84 e distribuzione delle chiavi",
          "codice": "01",
          "etichetta": "CAPITOLO 01"
        },
        {
          "inizio": 29,
          "titolo": "La QKD nelle reti",
          "codice": "02",
          "etichetta": "CAPITOLO 02"
        },
        {
          "inizio": 46,
          "titolo": "Codifica superdensa",
          "codice": "03",
          "etichetta": "CAPITOLO 03"
        },
        {
          "inizio": 57,
          "titolo": "Parità, rumore e sindromi",
          "codice": "04A",
          "etichetta": "CAPITOLO 04 · PRIMA PARTE"
        },
        {
          "inizio": 77,
          "titolo": "Codici e operazioni logiche",
          "codice": "04B",
          "etichetta": "CAPITOLO 04 · SECONDA PARTE"
        }
      ],
      "titoli": [
        "Protocolli quantistici",
        "Indice della dispensa",
        "Stati, registri e ordine delle operazioni",
        "Ampiezze e probabilità di misura",
        "Le due basi usate da BB84",
        "Inversione di bit e cambio di fase",
        "La CNOT e le correlazioni fra due qubit",
        "La preparazione di una coppia di Bell",
        "La misura nella base di Bell",
        "BB84 e distribuzione delle chiavi",
        "Una chiave casuale condivisa",
        "Cifratura e decifratura di otto bit",
        "Una chiave indipendente per ogni messaggio",
        "Le quattro preparazioni di Alice",
        "La scelta di misura di Bob",
        "La misura quando le basi coincidono",
        "Due esiti equiprobabili con basi diverse",
        "La selezione delle basi coincidenti",
        "Nove trasmissioni e quattro bit selezionati",
        "La stima degli errori sul campione",
        "Il disturbo nei dati selezionati",
        "Un tasso di errore del 25 per cento",
        "Il tasso di errore di due gruppi di segnali",
        "La dimensione del campione di controllo",
        "Il segnale e lo stato dell’ambiente",
        "La conservazione dei prodotti scalari",
        "BB84 con coppie di Bell",
        "Dai dati selezionati alla chiave",
        "La QKD nelle comunicazioni protette",
        "Le proprietà di una comunicazione protetta",
        "Il periodo di riservatezza dei dati",
        "PQC, QKD e chiavi precondivise",
        "L’identità degli interlocutori",
        "La fiducia iniziale e la crescita della rete",
        "La chiave distribuita e i dati cifrati",
        "Generazione casuale e gestione dei segreti",
        "Le perdite nel collegamento ottico",
        "La fiducia nei nodi intermedi",
        "Ripetitori e collegamenti satellitari",
        "Apparati specializzati e integrazione",
        "Il modello fisico e gli apparati reali",
        "Standardizzazione e interoperabilità",
        "La disponibilità del collegamento",
        "Autenticazione e alternative alla QKD",
        "La valutazione della NATO sulla QKD",
        "Codifica superdensa",
        "Due bit per qubit trasmesso",
        "I due invii nella codifica superdensa",
        "Le quattro operazioni di Alice",
        "La decodifica dei due bit",
        "La matrice densità e il qubit di Bob",
        "L’entropia di uno stato quantistico",
        "Entropia della coppia e dei singoli qubit",
        "L’entropia condizionata negativa",
        "La capacità del canale con una coppia condivisa",
        "L’informazione accessibile e il limite di Holevo",
        "Correzione degli errori quantistici",
        "La ripetizione di un bit classico",
        "La codifica lineare di un qubit",
        "Il circuito di codifica a tre qubit",
        "Le tre possibili inversioni di bit",
        "Misura di un qubit e misura di parità",
        "Registrare le parità su due ausiliari",
        "La tabella delle sindromi",
        "Il recupero dopo un errore sul qubit centrale",
        "La conservazione delle ampiezze logiche",
        "Due inversioni e una diagnosi ambigua",
        "Un errore di fase con sindrome nulla",
        "Un errore combinato di bit e fase",
        "L’interazione del qubit con l’ambiente",
        "Un errore continuo e una sindrome discreta",
        "Le parità come osservabili",
        "Il circuito per misurare un’osservabile",
        "La misura come proiezione su due sottospazi",
        "Controlli compatibili e proiettori di sindrome",
        "La dimensione dello spazio degli errori",
        "I quattro controlli del codice a cinque qubit",
        "La commutazione dei controlli",
        "Le parole logiche del codice a cinque qubit",
        "Le sedici sindromi del codice a cinque qubit",
        "Un errore combinato sul qubit 2",
        "Preparare una parola logica a cinque qubit",
        "I sei controlli del codice di Steane",
        "Costruire gli stati logici di Steane",
        "Le componenti delle due parole logiche",
        "La posizione dell’errore in tre bit",
        "Distinguere errori di bit, fase e combinati",
        "La sindrome (110, 110) nel codice di Steane",
        "Il circuito di codifica a sette qubit",
        "Dagli ingressi 0 e 1 alle parole di Steane",
        "Le porte logiche X e Z",
        "Hadamard su tutti i sette qubit",
        "La CNOT fra due parole logiche",
        "La propagazione degli errori attraverso CNOT",
        "Il ripristino degli ausiliari",
        "I tre blocchi del codice di Shor",
        "Otto controlli e un esempio di degenerazione",
        "Quattro codici per un qubit logico",
        "Le informazioni ricavate dalla misura",
        "Riferimenti e indicazioni di lettura"
      ],
      "capitoli": [
        {
          "inizio": 10,
          "titolo": "BB84 e distribuzione delle chiavi",
          "codice": "01"
        },
        {
          "inizio": 29,
          "titolo": "La QKD nelle comunicazioni protette",
          "codice": "02"
        },
        {
          "inizio": 46,
          "titolo": "Codifica superdensa",
          "codice": "03"
        },
        {
          "inizio": 57,
          "titolo": "Correzione degli errori quantistici",
          "codice": "04"
        }
      ],
      "titoloIndice": "Indice dei quattro capitoli",
      "ultimaVoce": "Riferimenti e indicazioni di lettura"
    },
    {
      "numero": 8,
      "titolo": "Rumore e correzione degli errori",
      "introduzione": "La perdita di coerenza riduce la visibilità delle frange. Nei circuiti di memoria il confronto fra conteggi e previsioni richiede anche un modello delle correlazioni fra errori. Con inversioni indipendenti di probabilità 0,1 e recupero ideale, la probabilità di errore logico scende da 0,028 con tre qubit a 0,00856 con cinque.",
      "pdf": "Slide/Modulo_08/Modulo_08.pdf",
      "inglese": {
        "titolo": "Noise and error correction",
        "pdf": "Slide/Modulo_08/Modulo_08_en.pdf",
        "parti": [
          "States and noise channels",
          "Size and depth",
          "Circuits and measurements",
          "Testing the models",
          "Memory and characterization"
        ],
        "lezioni": {
          "M8.01": {
            "titolo": "From a state vector to a density matrix",
            "verifica": [
              "Two sources give zero in 50% of Z measurements. Compare the probabilities for |+⟩ and the mixture I/2 after applying H. Can a single zero distinguish the sources?",
              "Since H|+⟩ = |0⟩, the first source always gives zero. For the second, H(I/2)H = I/2 and P(0) = 1/2. A single zero is consistent with both. Under ideal conditions a single one rules out the first source."
            ]
          },
          "M8.02": {
            "titolo": "Noise channels",
            "verifica": [
              "With depolarizing parameter 0.2, how likely is a one starting from zero?",
              "The I/2 component has weight 0.2 and gives one half the time, so the probability is 0.1. X flips with probability 0.2 would give 0.2."
            ]
          },
          "M8.03": {
            "titolo": "Decoherence and visibility",
            "verifica": [
              "A phase-flip channel has p = 0.75. At what phase does the fringe peak?",
              "The coefficient 1 − 2p is −0.5. The maximum occurs at π and equals 0.75. The minimum is 0.25 and the visibility is 0.5."
            ]
          },
          "M8.04": {
            "titolo": "Encoding and the two parity checks",
            "verifica": [
              "What parities do 100 and 011 give in wire order 0, 1, 2?",
              "In both words the first two bits differ and the last two agree. The syndrome is 10. Assuming one flip, correct the leftmost wire. Here it is wire 0, whereas on page 64 of Module 07 it was wire 2. Both conventions report the left pair’s parity first."
            ]
          },
          "M8.05": {
            "titolo": "The benefit of error correction",
            "verifica": [
              "Find the three-qubit logical error rate for independent 5% flips and ideal recovery.",
              "Two or three errors cause failure. Their combined probability is 3 × 0.05² × 0.95 + 0.05³ = 0.00725, or 0.725%."
            ]
          },
          "M8.06": {
            "titolo": "Threshold and cost of concatenation",
            "verifica": [
              "For c = 100 and initial p = 0.001, what error rate does the second level predict?",
              "The first level gives 100 × 0.001² = 0.0001 and the second gives 0.000001. With seven qubits per block at each level, the data occupy 49 qubits."
            ]
          },
          "M8.07": {
            "titolo": "Fidelity and purity",
            "verifica": [
              "A Z flip acts on |+⟩ with certainty. Find the purity and fidelity to the input.",
              "The output is pure |−⟩. Its purity is one and its fidelity to |+⟩ is zero because the vectors are orthogonal."
            ]
          },
          "M8.08": {
            "titolo": "Block size",
            "verifica": [
              "How many minimum-weight fault patterns defeat a majority vote on seven wires?",
              "Four faults are required. There are 35 ways to choose four of seven wires. These minimum patterns alone contribute 35p⁴(1 − p)³."
            ]
          },
          "M8.09": {
            "titolo": "Number of levels",
            "verifica": [
              "An initial normalized error of 0.5 passes through three quadratic levels. What is the result?",
              "Each step doubles the exponent. After three steps we have 0.5⁸ = 1/256. Divide by c to recover the probability."
            ]
          },
          "M8.10": {
            "titolo": "Noise and useful depth",
            "verifica": [
              "With depolarizing parameter 0.01, how many steps allow fidelity of at least 0.90?",
              "The contrast must remain at least 0.80. Since 0.99²² exceeds 0.80 and 0.99²³ falls below it, the maximum is 22 steps."
            ]
          },
          "M8.11": {
            "titolo": "Correlated errors",
            "verifica": [
              "With p = 0.1 per wire, half the trials use a single shared error. Find the logical error rate.",
              "The two branches have logical probabilities 0.1 and 0.028. Their mean is 0.064. Both branches have the same local error probabilities."
            ]
          },
          "M8.12": {
            "titolo": "Simulator memory and trajectories",
            "verifica": [
              "How much memory does a dense 12-qubit density matrix require at 16 bytes per entry?",
              "It has 4¹² entries. Multiplying by 16 gives 2²⁸ bytes, or 256 MiB, before any working copies."
            ]
          },
          "M8.13": {
            "titolo": "From prediction to sample",
            "verifica": [
              "Five XX pairs and two Hadamards remain in the circuit, all subject to the channel. How many steps enter the prediction?",
              "There are 12 steps. Check the compiled circuit because consecutive X gates can cancel. At p = 0.01 the 12-step prediction is about 0.9432."
            ]
          },
          "M8.14": {
            "titolo": "The syndrome circuit",
            "verifica": [
              "Why does ancilla readout preserve the phase between 010 and 101?",
              "Both components have syndrome 11. The ancilla state factors out, so the measurement reveals no information about the relative weights of the words."
            ]
          },
          "M8.15": {
            "titolo": "Gate cost of error correction",
            "verifica": [
              "How many CNOTs extract both parities? What is the minimum depth with two ancillas?",
              "Each parity needs two CNOTs, giving four gates. The middle wire participates twice, requiring at least two layers. With suitable connectivity two suffice."
            ]
          },
          "M8.16": {
            "titolo": "One measurement in three notations",
            "verifica": [
              "Which parity outcome corresponds to eigenvalue −1 of ZᵢZⱼ?",
              "The eigenvalue is (−1)ˢ, so s = 1 and the bits differ. Verification should also check register coherence after measurement."
            ]
          },
          "M8.17": {
            "titolo": "Resources for a logical memory",
            "verifica": [
              "How many qubits do you save by reusing one ancilla?",
              "The simultaneous count drops from five to four. All four extraction CNOTs now share one ancilla, which must be reset to zero between readouts."
            ]
          },
          "M8.18": {
            "titolo": "Reporting simulation results",
            "verifica": [
              "In 200,000 trials at predicted rate 0.028 you observe 5,680 errors. How far is this from expectation?",
              "The expected count is 5,600 and the binomial standard deviation is about 73.8. The excess of 80 is about 1.08 standard deviations."
            ]
          },
          "M8.19": {
            "titolo": "The control branch",
            "verifica": [
              "Why can p = 0.5 hide an accidental majority vote in the control experiment?",
              "At that point a single wire and the majority have the same error probability. At p = 0.2 the expected rates are 0.2 and 0.104."
            ]
          },
          "M8.20": {
            "titolo": "Error-correcting codes and noise models",
            "verifica": [
              "For p = 0.1, what is the logical phase error probability in the code that corrects X?",
              "One or three phase flips cause a logical error. The probability is 3 × 0.1 × 0.9² + 0.1³ = 0.244. Changing basis can protect the phase."
            ]
          },
          "M8.21": {
            "titolo": "A syndrome that reveals the data",
            "verifica": [
              "After reading one physical bit of logical |+⟩, each branch is pure. Does that establish phase preservation?",
              "No. Each branch contains only one logical word, with fidelity 1/2 to the target. Measuring parities preserves both components."
            ]
          },
          "M8.22": {
            "titolo": "Channel normalization",
            "verifica": [
              "What happens if you use pX in place of √p X for p = 0.2?",
              "The products K†K sum to 0.84 I and the trace becomes 0.84. Renormalizing would change the weight of the flip."
            ]
          },
          "M8.23": {
            "titolo": "Interpreting a threshold",
            "verifica": [
              "Where in the open interval do the exact three-wire and single-wire error rates meet?",
              "The single-wire rate minus the majority rate factors as p(1 − p)(1 − 2p), giving an interior crossing at 1/2. The value 1/3 comes from truncating at second order."
            ]
          },
          "M8.24": {
            "titolo": "Decoherence and the environment",
            "verifica": [
              "Environmental states have overlap magnitude 0.6. What purity remains for an initially balanced pure qubit?",
              "With unchanged populations the purity is (1 + 0.6²)/2 = 0.68. The ideal visibility is 0.6."
            ]
          },
          "M8.25": {
            "titolo": "Shor’s nine-qubit code",
            "verifica": [
              "Which sign checks change after a Z on the middle block?",
              "Both B₁B₂ and B₂B₃ contain B₂. Both eigenvalues become −1. The internal ZZ checks stay unchanged."
            ]
          },
          "M8.26": {
            "titolo": "Measuring coherence time",
            "verifica": [
              "Exponential visibility with no background halves in 40 microseconds. Find the coherence time.",
              "From exp(−40/T₂) = 1/2 we obtain T₂ = 40/ln 2, about 57.7 microseconds. Several waiting times let us test the model."
            ]
          },
          "M8.27": {
            "titolo": "Ten measurement cycles",
            "verifica": [
              "How many classical bits and CNOTs do ten cycles require with initial encoding and all outcomes retained?",
              "Two bits per cycle give 20 bits. Add two encoding CNOTs to the 40 extraction CNOTs for a total of 42."
            ]
          },
          "M8.28": {
            "titolo": "Validating the simulator",
            "verifica": [
              "Does multiplying one Kraus operator by i change the channel?",
              "The factor i appears with its conjugate −i from the adjoint. Their product is one, so the channel stays unchanged."
            ]
          },
          "M8.29": {
            "titolo": "Computation, simulation and measurement",
            "verifica": [
              "What observation separates two models with the same error rate on each wire?",
              "Count trials in which the first two wires both fail. At p = 0.1 the independent model predicts 0.01, whereas a shared error in 50% of trials gives 0.055."
            ]
          },
          "M8.30": {
            "titolo": "The final report",
            "verifica": [
              "A corrected block has a 2.8% error rate and the control has 10%. Find the absolute improvement.",
              "The difference is 7.2 percentage points. Interpreting it requires the noise model, duration and recovery procedure and, for observed frequencies, the trial count in each branch."
            ]
          }
        },
        "introduzione": "Loss of coherence reduces fringe visibility. In a memory circuit, comparing predicted and observed counts also requires a model of error correlations. For independent flips of probability 0.1 and ideal recovery, the logical error probability falls from 0.028 with three qubits to 0.00856 with five."
      },
      "pagine": 68,
      "edizione": "Ars Computandi Quantica",
      "lezioni": [
        {
          "id": "M8.01",
          "titolo": "Dal vettore alla matrice densità",
          "da": 1,
          "a": 5,
          "letture": [
            "rho",
            "mix"
          ],
          "approfondimenti": [
            "grho"
          ]
        },
        {
          "id": "M8.02",
          "titolo": "I canali di rumore",
          "da": 6,
          "a": 7,
          "letture": [
            "env",
            "flip"
          ],
          "approfondimenti": [
            "damp"
          ]
        },
        {
          "id": "M8.03",
          "titolo": "Decoerenza e visibilità",
          "da": 8,
          "a": 9,
          "letture": [
            "phase",
            "gdec"
          ],
          "approfondimenti": [
            "coh"
          ]
        },
        {
          "id": "M8.04",
          "titolo": "La codifica e le due parità",
          "da": 10,
          "a": 11,
          "letture": [
            "three",
            "mthree"
          ],
          "approfondimenti": [
            "msyn"
          ]
        },
        {
          "id": "M8.05",
          "titolo": "Il vantaggio della correzione",
          "da": 12,
          "a": 13,
          "letture": [
            "three",
            "prob"
          ],
          "approfondimenti": [
            "mthree"
          ]
        },
        {
          "id": "M8.06",
          "titolo": "Soglia e costo della concatenazione",
          "da": 14,
          "a": 15,
          "letture": [
            "fault",
            "mseven"
          ],
          "approfondimenti": [
            "mse"
          ]
        },
        {
          "id": "M8.07",
          "titolo": "Fedeltà e purezza",
          "da": 16,
          "a": 18,
          "letture": [
            "rho",
            "flip"
          ],
          "approfondimenti": [
            "gdec"
          ]
        },
        {
          "id": "M8.08",
          "titolo": "La dimensione del blocco",
          "da": 19,
          "a": 20,
          "letture": [
            "three",
            "prob"
          ],
          "approfondimenti": [
            "mthree"
          ]
        },
        {
          "id": "M8.09",
          "titolo": "Il numero di livelli",
          "da": 21,
          "a": 22,
          "letture": [
            "fault",
            "mse"
          ],
          "approfondimenti": []
        },
        {
          "id": "M8.10",
          "titolo": "Rumore e profondità utile",
          "da": 23,
          "a": 24,
          "letture": [
            "env",
            "flip"
          ],
          "approfondimenti": [
            "gdec"
          ]
        },
        {
          "id": "M8.11",
          "titolo": "Errori correlati",
          "da": 25,
          "a": 26,
          "letture": [
            "three",
            "prob"
          ],
          "approfondimenti": [
            "fault"
          ]
        },
        {
          "id": "M8.12",
          "titolo": "Memoria e traiettorie del simulatore",
          "da": 27,
          "a": 28,
          "letture": [
            "rho",
            "tensor"
          ],
          "approfondimenti": [
            "env"
          ]
        },
        {
          "id": "M8.13",
          "titolo": "Dalla previsione al campione",
          "da": 29,
          "a": 31,
          "letture": [
            "meas",
            "prob"
          ],
          "approfondimenti": [
            "env"
          ]
        },
        {
          "id": "M8.14",
          "titolo": "Il circuito di sindrome",
          "da": 32,
          "a": 33,
          "letture": [
            "msyn",
            "three"
          ],
          "approfondimenti": [
            "ctrl"
          ]
        },
        {
          "id": "M8.15",
          "titolo": "Il costo della correzione in porte",
          "da": 34,
          "a": 35,
          "letture": [
            "fault",
            "ctrl"
          ],
          "approfondimenti": [
            "msyn"
          ]
        },
        {
          "id": "M8.16",
          "titolo": "La stessa misura in tre notazioni",
          "da": 36,
          "a": 37,
          "letture": [
            "proj",
            "msyn"
          ],
          "approfondimenti": [
            "sm"
          ]
        },
        {
          "id": "M8.17",
          "titolo": "Le risorse di una memoria logica",
          "da": 38,
          "a": 39,
          "letture": [
            "three",
            "ctrl"
          ],
          "approfondimenti": [
            "fault"
          ]
        },
        {
          "id": "M8.18",
          "titolo": "Il resoconto di una simulazione",
          "da": 40,
          "a": 41,
          "letture": [
            "prob",
            "meas"
          ],
          "approfondimenti": []
        },
        {
          "id": "M8.19",
          "titolo": "Il ramo di controllo",
          "da": 42,
          "a": 44,
          "letture": [
            "prob",
            "three"
          ],
          "approfondimenti": []
        },
        {
          "id": "M8.20",
          "titolo": "Codice di correzione e modello di rumore",
          "da": 45,
          "a": 46,
          "letture": [
            "zflip",
            "three"
          ],
          "approfondimenti": [
            "merr"
          ]
        },
        {
          "id": "M8.21",
          "titolo": "Una sindrome che rivela il dato",
          "da": 47,
          "a": 48,
          "letture": [
            "red",
            "msyn"
          ],
          "approfondimenti": [
            "proj"
          ]
        },
        {
          "id": "M8.22",
          "titolo": "La normalizzazione di un canale",
          "da": 49,
          "a": 50,
          "letture": [
            "env",
            "adj"
          ],
          "approfondimenti": [
            "povm"
          ]
        },
        {
          "id": "M8.23",
          "titolo": "Il significato della soglia",
          "da": 51,
          "a": 52,
          "letture": [
            "fault",
            "three"
          ],
          "approfondimenti": []
        },
        {
          "id": "M8.24",
          "titolo": "Decoerenza e ambiente",
          "da": 53,
          "a": 54,
          "letture": [
            "red",
            "env"
          ],
          "approfondimenti": [
            "gdec"
          ]
        },
        {
          "id": "M8.25",
          "titolo": "Il codice di Shor a nove qubit",
          "da": 55,
          "a": 57,
          "letture": [
            "nine",
            "mn"
          ],
          "approfondimenti": [
            "sm"
          ]
        },
        {
          "id": "M8.26",
          "titolo": "Misure del tempo di coerenza",
          "da": 58,
          "a": 59,
          "letture": [
            "gdec",
            "coh"
          ],
          "approfondimenti": [
            "prob"
          ]
        },
        {
          "id": "M8.27",
          "titolo": "Dieci cicli di misura",
          "da": 60,
          "a": 61,
          "letture": [
            "ctrl",
            "msyn"
          ],
          "approfondimenti": [
            "fault"
          ]
        },
        {
          "id": "M8.28",
          "titolo": "Il collaudo del simulatore",
          "da": 62,
          "a": 63,
          "letture": [
            "env",
            "rho"
          ],
          "approfondimenti": [
            "basis"
          ]
        },
        {
          "id": "M8.29",
          "titolo": "Calcolo, simulazione e misura",
          "da": 64,
          "a": 65,
          "letture": [
            "prob",
            "meas"
          ],
          "approfondimenti": [
            "three"
          ]
        },
        {
          "id": "M8.30",
          "titolo": "La relazione conclusiva",
          "da": 66,
          "a": 68,
          "letture": [
            "three",
            "fault"
          ],
          "approfondimenti": [
            "prob"
          ]
        }
      ],
      "titoli": [
        "Rumore e correzione degli errori",
        "Indice della dispensa",
        "Stati e canali di rumore",
        "La matrice densità di una sovrapposizione e di una miscela",
        "Le probabilità di misura nella base X",
        "Operatori di Kraus e conservazione della traccia",
        "Quattro canali di rumore nella base di calcolo",
        "Dalla fase alla probabilità di lettura",
        "Visibilità e segno del contrasto",
        "La codifica a tre qubit",
        "Due parità per localizzare un’inversione",
        "La probabilità di errore logico",
        "Il confronto fra errore fisico ed errore logico",
        "Un modello quadratico per la concatenazione",
        "Il numero di qubit fisici per livello",
        "Dimensione e profondità",
        "Fedeltà rispetto a uno stato puro",
        "Purezza e fedeltà dopo un errore di fase",
        "La maggioranza su un blocco dispari",
        "L’errore logico con tre, cinque e sette qubit",
        "La distanza dalla soglia",
        "Il numero di livelli per un dato tasso di errore",
        "Il rumore accumulato con la profondità",
        "La profondità massima per una fedeltà minima",
        "La propagazione delle inversioni fra fili vicini",
        "Errori correlati a probabilità marginale costante",
        "La memoria richiesta dal simulatore",
        "La media su traiettorie casuali",
        "Circuiti e misure",
        "Le porte eseguite e le applicazioni del canale",
        "La variabilità dei conteggi di misura",
        "Il circuito di estrazione della sindrome",
        "La coerenza dopo la lettura delle parità",
        "Il costo di un ciclo di misura",
        "Il contributo delle CNOT all’errore logico",
        "Tre rappresentazioni della stessa parità",
        "La verifica della sindrome nelle tre implementazioni",
        "Le risorse di una memoria a tre qubit",
        "Il riuso di un solo ausiliario",
        "La simulazione di inversioni indipendenti",
        "Previsione esatta e stima campionaria",
        "Verifica dei modelli",
        "La scelta del ramo di controllo",
        "Un confronto numerico fra uno e tre fili",
        "Un errore di fase invisibile alle parità",
        "Cambiare base per proteggere la fase",
        "La misura del primo qubit del blocco",
        "Lo stato condizionato all’esito della misura",
        "La normalizzazione degli operatori di Kraus",
        "La traccia dello stato e la probabilità di un esito",
        "Dipendenza della soglia dal modello di guasto",
        "La soglia del codice a ripetizione su tre qubit",
        "La coerenza del qubit dopo l’interazione con l’ambiente",
        "Visibilità e sovrapposizione degli stati dell’ambiente",
        "Memoria e caratterizzazione",
        "Il codice di Shor a nove qubit",
        "Due controlli per i segni dei blocchi",
        "La stima del tempo di coerenza",
        "Dimensione del campione e precisione della stima",
        "Il costo di dieci letture della sindrome",
        "La durata di dieci cicli di misura",
        "Controlli sul simulatore di canali",
        "Le fasi degli operatori di Kraus e l’invarianza del canale",
        "Previsioni, simulazioni e misure dell’errore logico",
        "Due modelli con lo stesso errore locale",
        "I dati da riportare in una prova di memoria",
        "Il vantaggio della correzione in presenza di errori comuni",
        "Riferimenti e percorsi di lettura"
      ],
      "capitoli": [
        {
          "inizio": 3,
          "titolo": "Stati e canali di rumore",
          "codice": "01"
        },
        {
          "inizio": 16,
          "titolo": "Dimensione e profondità",
          "codice": "02"
        },
        {
          "inizio": 29,
          "titolo": "Circuiti e misure",
          "codice": "03"
        },
        {
          "inizio": 42,
          "titolo": "Verifica dei modelli",
          "codice": "04"
        },
        {
          "inizio": 55,
          "titolo": "Memoria e caratterizzazione",
          "codice": "05"
        }
      ],
      "parti": [
        {
          "inizio": 1,
          "titolo": "Stati e canali di rumore",
          "codice": "01",
          "etichetta": "CAPITOLO 01"
        },
        {
          "inizio": 16,
          "titolo": "Dimensione e profondità",
          "codice": "02",
          "etichetta": "CAPITOLO 02"
        },
        {
          "inizio": 29,
          "titolo": "Circuiti e misure",
          "codice": "03",
          "etichetta": "CAPITOLO 03"
        },
        {
          "inizio": 42,
          "titolo": "Verifica dei modelli",
          "codice": "04",
          "etichetta": "CAPITOLO 04"
        },
        {
          "inizio": 55,
          "titolo": "Memoria e caratterizzazione",
          "codice": "05",
          "etichetta": "CAPITOLO 05"
        }
      ],
      "titoloIndice": "Indice dei cinque capitoli",
      "ultimaVoce": "Riferimenti e percorsi di lettura"
    },
    {
      "numero": 9,
      "titolo": "Distinguibilità e misure quantistiche",
      "introduzione": "Nell’esempio iniziale Alice sceglie con uguale probabilità fra due stati non ortogonali. Misurando nella base Z, Bob riconosce in media 820 segnali su mille. Ruotando la base di misura, Bob porta il numero atteso di risposte corrette a 900. Dalle proiezioni si ricava la rotazione ottima e dal limite di Helstrom si vede come il risultato dipenda dalle probabilità iniziali. Per distinguere due canali occorre scegliere anche lo stato della sonda.",
      "pdf": "Slide/Modulo_09/Modulo_09.pdf",
      "inglese": {
        "titolo": "State discrimination and quantum measurements",
        "pdf": "Slide/Modulo_09/Modulo_09_en.pdf",
        "parti": [
          "Decision rules",
          "Measurement bases",
          "The Helstrom bound",
          "Prior probabilities and mixed states",
          "Distance and fidelity",
          "Measurement and disturbance",
          "Copies and noise",
          "Distinguishing two channels"
        ],
        "lezioni": {
          "M9.01": {
            "titolo": "The source and state overlap",
            "verifica": [
              "Two real unit vectors have inner product 3/5. What is the probability of projecting the second onto the first?",
              "Square the magnitude of the inner product to obtain 9/25, or 0.36."
            ]
          },
          "M9.02": {
            "titolo": "From Born probabilities to a decision",
            "verifica": [
              "Among 680 zero readings, 180 came from B. What is the posterior weight of A given zero?",
              "There are 680 − 180 = 500 cases of A. Divide by the total number of zeros to obtain 500/680 ≈ 0.7353."
            ]
          },
          "M9.03": {
            "titolo": "Phases, orthogonality and detector errors",
            "verifica": [
              "A device is right 82% of the time and then randomly reverses its answer with probability 10%. How often is the final answer right?",
              "It keeps 90% of correct answers and recovers 10% of errors. Success is 0.82 × 0.90 + 0.18 × 0.10 = 0.756."
            ]
          },
          "M9.04": {
            "titolo": "From the X basis to the optimal rotation",
            "verifica": [
              "For two equally likely signals separated by 60° in the real plane, which rotation is optimal?",
              "For α = 60°, the optimal basis angle is θ = (60° − 90°)/2 = −15°. The success probability is (1 + sin 60°)/2 ≈ 0.9330. Select “Exercise” in the simulator with A at 50%. For the states on page 2, where cos α = 0.6, the optimal rotation is about −18.435° and the success probability drops to 90%."
            ]
          },
          "M9.05": {
            "titolo": "Measurement vectors and the readout gate",
            "verifica": [
              "The measurement vector is (3, −1)/√10. What is the outcome probability on A?",
              "The projection amplitude for (1, 0) is 3/√10. Squaring gives 9/10."
            ]
          },
          "M9.06": {
            "titolo": "Complex phases and choice of basis",
            "verifica": [
              "Why is the inner product of normalized (1, i) with itself one?",
              "The bra contains −i. The product is (1 + (−i)i)/2 = 1. A plain transpose would give zero."
            ]
          },
          "M9.07": {
            "titolo": "Effects and measurements with several outcomes",
            "verifica": [
              "Group two effects with diagonals (0.7, 0) and (0.3, 0.2). Which effect completes the measurement?",
              "Their sum has diagonal (1, 0.2). Subtracting it from the identity leaves diagonal (0, 0.8)."
            ]
          },
          "M9.08": {
            "titolo": "The trine measurement and its optimality",
            "verifica": [
              "Why is the success probability at most 2/3 for three equally likely pure qubit states?",
              "The probability of correctly identifying each letter is at most the trace of its effect. The traces sum to 2 and each letter carries weight 1/3."
            ]
          },
          "M9.09": {
            "titolo": "The Holevo–Helstrom bound",
            "verifica": [
              "The difference of two states has eigenvalues 0.65 and −0.65. With equal priors, how often can you decide correctly?",
              "The trace norm is 1.30 and the trace distance is 0.65. Optimal success is (1 + 0.65)/2 = 0.825."
            ]
          },
          "M9.10": {
            "titolo": "Total variation and coherences",
            "verifica": [
              "Find the total variation distance between (0.6, 0.4) and (0.1, 0.9).",
              "The absolute differences are 0.5 and 0.5. Halving their sum gives 0.5."
            ]
          },
          "M9.11": {
            "titolo": "Rare letters and the weighted difference",
            "verifica": [
              "A has prior 0.9. Outcome v has probability 0.1 on A and 0.9 on B. What is the probability of A given v?",
              "Both joint weights are 0.09. Normalization gives 0.09/0.18 = 0.5."
            ]
          },
          "M9.12": {
            "titolo": "Computing the new optimal basis",
            "verifica": [
              "With priors 0.9 and 0.1 and overlap 0.6, how much does the optimal measurement improve on the Z basis?",
              "The maximum is (1 + √0.8704)/2 ≈ 0.966476. Subtracting 0.964 gives about 2.476 additional correct decisions per thousand signals."
            ]
          },
          "M9.13": {
            "titolo": "Mixed states and decision costs",
            "verifica": [
              "A has diagonal (0.8, 0.2), B is uniform and the prior on A is 0.8. For this readout and equal error costs, when should you choose B?",
              "Never. A has joint weights 0.64 and 0.16, while B has weight 0.10 for either outcome."
            ]
          },
          "M9.14": {
            "titolo": "Error-free decisions and abstention",
            "verifica": [
              "Two equally likely pure states have overlap magnitude 0.6. Can you give conclusive answers 50% of the time without errors?",
              "The inconclusive probability is at least 0.6. At most 0.4 remains for conclusive answers, ruling out 50%."
            ]
          },
          "M9.15": {
            "titolo": "Distance and fidelity for pure states",
            "verifica": [
              "Two pure states have squared fidelity 0.51. What success probability is achievable with equal priors?",
              "The distance is √(1 − 0.51) = 0.7, giving optimal success 0.85."
            ]
          },
          "M9.16": {
            "titolo": "Matrix square roots and mixed states",
            "verifica": [
              "Two qubit states have determinants 0.16 and 0.09. The trace of their product is 0.5. Find the fidelity.",
              "Add twice the square root of the product of determinants to the trace of the product. This gives 0.5 + 2 × 0.12 = 0.74."
            ]
          },
          "M9.17": {
            "titolo": "The two Fuchs–van de Graaf inequalities",
            "verifica": [
              "If the fidelity is 0.64, what range of trace distances is allowed?",
              "The lower bound is 1 − √0.64 = 0.2 and the upper bound is √(1 − 0.64) = 0.6."
            ]
          },
          "M9.18": {
            "titolo": "Instruments, filters and conditional states",
            "verifica": [
              "A filter has transmission amplitudes 0.9 and 0.6. What fraction of |+⟩ passes through?",
              "The components have equal weights, giving (0.81 + 0.36)/2 = 0.585."
            ]
          },
          "M9.19": {
            "titolo": "The gentle measurement lemma",
            "verifica": [
              "A square-root filter accepts with probability at least 0.9975. How far can the accepted state be from the input?",
              "Rejection has probability at most 1 − 0.9975 = 0.0025. The normalized trace distance between the input and accepted state is at most √0.0025 = 0.05."
            ]
          },
          "M9.20": {
            "titolo": "Successive readings and loss of coherence",
            "verifica": [
              "Initial coherence 0.5 undergoes two measurements of strength 0.6 with outcomes discarded. How much remains?",
              "Each step contributes √(1 − 0.36) = 0.8. The final value is 0.5 × 0.8 × 0.8 = 0.32."
            ]
          },
          "M9.21": {
            "titolo": "Multiple copies, majority voting and joint measurements",
            "verifica": [
              "Three readings are independent given the letter, each with success probability 0.9. How likely is a wrong majority?",
              "Add the probability of three errors and the three ways to have two errors. The result is 0.001 + 3 × 0.01 × 0.9 = 0.028."
            ]
          },
          "M9.22": {
            "titolo": "Noise and contractivity",
            "verifica": [
              "The initial distance is 0.8. One quarter of signals are replaced by the same state without a flag. What distance remains?",
              "The common contribution cancels in the difference, leaving 0.75 × 0.8 = 0.6."
            ]
          },
          "M9.23": {
            "titolo": "Mutual information, entropy and compression",
            "verifica": [
              "How can a strategy with 90% success convey zero bits?",
              "If A has prior 0.9, always answer A. A constant answer leaves uncertainty about the letter unchanged."
            ]
          },
          "M9.24": {
            "titolo": "Designing a channel probe",
            "verifica": [
              "Which input distinguishes the identity from X with certainty in one use, |0⟩ or |+⟩?",
              "For |0⟩ the identity returns |0⟩ and X returns |1⟩. A Z measurement distinguishes them with certainty. Both operations leave |+⟩ unchanged."
            ]
          },
          "M9.25": {
            "titolo": "The benefit of an entangled reference",
            "verifica": [
              "Two channels are equally likely. One acts as the identity and the other completely depolarizes the input in 20% of uses and otherwise preserves it. What success probability does a Bell pair give?",
              "Scale the complete replacement distance 3/4 by 0.2. Success is (1 + 0.15)/2 = 0.575."
            ]
          },
          "M9.26": {
            "titolo": "Study guide and final review",
            "verifica": [
              "A state has fidelity at least 0.96 to a reference. How often can you distinguish them with equal priors?",
              "The distance is at most √0.04 = 0.2, so success is at most 0.6."
            ]
          }
        },
        "introduzione": "Alice chooses between two nonorthogonal states with equal probability. In the opening example, Bob expects to identify 820 of every 1,000 signals correctly by measuring in the Z basis. Rotating the measurement basis raises that figure to 900. The projections determine the optimal rotation, and the Helstrom bound shows how the best success probability depends on the priors. Distinguishing two channels also requires choosing a probe state."
      },
      "pagine": 148,
      "edizione": "Ars Computandi Quantica",
      "lezioni": [
        {
          "id": "M9.01",
          "titolo": "La sorgente e la sovrapposizione",
          "da": 1,
          "a": 6,
          "letture": [
            "w9.1"
          ],
          "approfondimenti": [
            "w4.1"
          ]
        },
        {
          "id": "M9.02",
          "titolo": "Dalle probabilità di Born alla decisione",
          "da": 7,
          "a": 11,
          "letture": [
            "w4.2"
          ],
          "approfondimenti": [
            "w9.1"
          ]
        },
        {
          "id": "M9.03",
          "titolo": "Fasi, ortogonalità ed errori del rivelatore",
          "da": 12,
          "a": 18,
          "letture": [
            "w4.2"
          ],
          "approfondimenti": [
            "w4.7"
          ]
        },
        {
          "id": "M9.04",
          "titolo": "Dalla base X alla rotazione ottima",
          "da": 19,
          "a": 24,
          "letture": [
            "w9.1"
          ],
          "approfondimenti": [
            "w4.2"
          ]
        },
        {
          "id": "M9.05",
          "titolo": "I vettori della misura e la porta di lettura",
          "da": 25,
          "a": 30,
          "letture": [
            "w4.2"
          ],
          "approfondimenti": [
            "w9.1"
          ]
        },
        {
          "id": "M9.06",
          "titolo": "Fasi complesse e scelta della base",
          "da": 31,
          "a": 36,
          "letture": [
            "w9.1"
          ],
          "approfondimenti": [
            "w9.2"
          ]
        },
        {
          "id": "M9.07",
          "titolo": "Effetti e misure con più esiti",
          "da": 37,
          "a": 40,
          "letture": [
            "w4.2"
          ],
          "approfondimenti": [
            "w9.1"
          ]
        },
        {
          "id": "M9.08",
          "titolo": "La misura trina e la sua ottimalità",
          "da": 41,
          "a": 44,
          "letture": [
            "w4.2"
          ],
          "approfondimenti": [
            "w9.1"
          ]
        },
        {
          "id": "M9.09",
          "titolo": "Il limite di Holevo e Helstrom",
          "da": 45,
          "a": 52,
          "letture": [
            "w9.1"
          ],
          "approfondimenti": [
            "w4.1"
          ]
        },
        {
          "id": "M9.10",
          "titolo": "Variazione totale e coerenze",
          "da": 53,
          "a": 56,
          "letture": [
            "w9.1"
          ],
          "approfondimenti": [
            "w4.2"
          ]
        },
        {
          "id": "M9.11",
          "titolo": "Lettere rare e differenza pesata",
          "da": 57,
          "a": 61,
          "letture": [
            "w9.1"
          ],
          "approfondimenti": [
            "w4.1"
          ]
        },
        {
          "id": "M9.12",
          "titolo": "Calcolo della nuova base ottima",
          "da": 62,
          "a": 66,
          "letture": [
            "w9.1"
          ],
          "approfondimenti": [
            "w9.2"
          ]
        },
        {
          "id": "M9.13",
          "titolo": "Stati misti e costo delle decisioni",
          "da": 67,
          "a": 71,
          "letture": [
            "w4.1"
          ],
          "approfondimenti": [
            "w9.1"
          ]
        },
        {
          "id": "M9.14",
          "titolo": "Risposte senza errore e astensione",
          "da": 72,
          "a": 76,
          "letture": [
            "w4.2"
          ],
          "approfondimenti": [
            "w9.1"
          ]
        },
        {
          "id": "M9.15",
          "titolo": "Distanza e fedeltà degli stati puri",
          "da": 77,
          "a": 80,
          "letture": [
            "w9.2"
          ],
          "approfondimenti": [
            "w9.3"
          ]
        },
        {
          "id": "M9.16",
          "titolo": "Radici di matrici e stati misti",
          "da": 81,
          "a": 88,
          "letture": [
            "w9.2"
          ],
          "approfondimenti": [
            "w4.1"
          ]
        },
        {
          "id": "M9.17",
          "titolo": "I due limiti di Fuchs e van de Graaf",
          "da": 89,
          "a": 96,
          "letture": [
            "w9.3"
          ],
          "approfondimenti": [
            "w9.6"
          ]
        },
        {
          "id": "M9.18",
          "titolo": "Strumenti, filtri e stato condizionato",
          "da": 97,
          "a": 101,
          "letture": [
            "w4.2"
          ],
          "approfondimenti": [
            "w5.3"
          ]
        },
        {
          "id": "M9.19",
          "titolo": "Il lemma della misura delicata",
          "da": 102,
          "a": 108,
          "letture": [
            "w9.4"
          ],
          "approfondimenti": [
            "w9.3"
          ]
        },
        {
          "id": "M9.20",
          "titolo": "Letture successive e perdita di coerenza",
          "da": 109,
          "a": 114,
          "letture": [
            "w4.4"
          ],
          "approfondimenti": [
            "w9.4"
          ]
        },
        {
          "id": "M9.21",
          "titolo": "Copie, maggioranza e letture congiunte",
          "da": 115,
          "a": 121,
          "letture": [
            "w9.1"
          ],
          "approfondimenti": [
            "w9.3"
          ]
        },
        {
          "id": "M9.22",
          "titolo": "Rumore e contrattività",
          "da": 122,
          "a": 125,
          "letture": [
            "w9.1"
          ],
          "approfondimenti": [
            "w4.7"
          ]
        },
        {
          "id": "M9.23",
          "titolo": "Informazione mutua, entropia e compressione",
          "da": 126,
          "a": 134,
          "letture": [
            "w10.4"
          ],
          "approfondimenti": [
            "w11.1",
            "w13.3",
            "w18.2"
          ]
        },
        {
          "id": "M9.24",
          "titolo": "Progettare la sonda per un canale",
          "da": 135,
          "a": 138,
          "letture": [
            "w9.1"
          ],
          "approfondimenti": [
            "w4.7"
          ]
        },
        {
          "id": "M9.25",
          "titolo": "Il vantaggio di un riferimento entangled",
          "da": 139,
          "a": 145,
          "letture": [
            "w9.1"
          ],
          "approfondimenti": [
            "w5.1"
          ]
        },
        {
          "id": "M9.26",
          "titolo": "Guida allo studio e verifica finale",
          "da": 146,
          "a": 148,
          "letture": [
            "w9.3"
          ],
          "approfondimenti": [
            "w9.4"
          ]
        }
      ],
      "titoli": [
        "Distinguibilità e misure quantistiche",
        "Discriminazione fra due stati di un qubit",
        "Indice del modulo",
        "Il confronto fra la lettera inviata e la risposta",
        "Le ampiezze dei due stati nella base Z",
        "Prodotto interno e probabilità di proiezione",
        "La misura nella base computazionale",
        "Le frequenze attese su mille invii",
        "La probabilità di A dopo la lettura di zero",
        "La regola di decisione nella base Z",
        "Le quattro regole di decisione a confronto",
        "Discriminazione perfetta di stati ortogonali",
        "La fase globale lascia invariate le probabilità",
        "La misura in Z è insensibile alla fase relativa",
        "La porta di Hadamard distingue i due segni",
        "Esercizio 1. Errori di lettura del rivelatore",
        "Soluzione 1. La probabilità della lettura 1",
        "Gli errori introdotti e corretti dal rivelatore",
        "Probabilità degli esiti nella base X",
        "Confronto fra le misure in X e in Z",
        "Rotazione della base nel piano delle ampiezze",
        "Probabilità di successo e angolo di misura",
        "L’angolo che massimizza la probabilità di successo",
        "Sensibilità della misura agli errori di rotazione",
        "I vettori della base ottima nel piano reale",
        "Le probabilità condizionate nella base ruotata",
        "La rotazione riduce gli errori da 180 a 100",
        "Affidabilità delle due risposte",
        "La direzione di misura sulla sfera di Bloch",
        "Rotazione attorno all’asse y prima della misura",
        "Due stati separati da 45 gradi nel piano reale",
        "Due stati sull’equatore della sfera di Bloch",
        "La coniugazione complessa nel proiettore",
        "Esercizio 2. Due stati a 30 gradi nel piano reale",
        "Soluzione 2. Il guadagno su 800 invii",
        "Più esiti di misura per una decisione binaria",
        "Effetti e misure generalizzate",
        "Un rivelatore a tre uscite dopo la misura in Z",
        "Probabilità di accensione delle tre spie",
        "Gli effetti associati alle due risposte",
        "La misura trina sulla sfera di Bloch",
        "La normalizzazione della misura trina",
        "Probabilità di successo della misura trina",
        "Ottimalità della misura trina",
        "Un solo effetto per la decisione binaria",
        "La differenza fra le matrici densità",
        "Le matrici densità dei segnali A e B",
        "Autovalori della differenza fra gli stati",
        "Gli autovettori della differenza e la base ottima",
        "Il limite di 900 risposte esatte su mille invii",
        "La norma di traccia",
        "Il teorema di Holevo e Helstrom",
        "Un esito con la stessa probabilità per due sorgenti",
        "Variazione totale e distanza di traccia",
        "Esercizio 3. Due matrici con coerenze opposte",
        "Soluzione 3. La misura delle coerenze in base X",
        "Probabilità iniziali nel rapporto di nove a uno",
        "L’esito v rende le due lettere equiprobabili",
        "La misura in Z con probabilità iniziali diverse",
        "La differenza pesata fra gli stati",
        "Il limite di Helstrom con probabilità a priori",
        "La matrice di Helstrom per i due segnali",
        "Lo scarto fra la misura in Z e il limite di Helstrom",
        "La base ottima per probabilità a priori diverse",
        "Il limite di Helstrom per due stati puri",
        "Effetto delle probabilità iniziali sul successo",
        "Due sorgenti di stati misti",
        "La misura ottima nella base comune",
        "Le soglie di decisione per i due esiti",
        "La risposta costante come strategia ottima",
        "Falsi allarmi e mancate rilevazioni",
        "Discriminazione senza errori con astensione",
        "Positività dell’effetto associato all’astensione",
        "La probabilità di una risposta conclusiva",
        "Esercizio 4. La probabilità minima di astensione",
        "Soluzione 4. Il limite imposto dalla sovrapposizione",
        "Fedeltà rispetto a uno stato puro",
        "La distanza fra due stati puri",
        "La probabilità di successo per due stati puri",
        "La massima sovrapposizione ammessa",
        "La radice quadrata positiva di una matrice",
        "La radice quadrata nella base degli autovettori",
        "La fedeltà per stati misti",
        "La fedeltà di due stati diagonali nella stessa base",
        "La fedeltà in termini di traccia e determinanti",
        "Due stati che non commutano",
        "Fedeltà e distanza per due stati non commutanti",
        "La distanza di traccia nella sfera di Bloch",
        "I limiti di Fuchs e van de Graaf",
        "La differenza fra le radici delle matrici densità",
        "Il limite inferiore per la distanza di traccia",
        "Il limite superiore per le distribuzioni degli esiti",
        "Il limite superiore per gli stati quantistici",
        "Le norme di traccia e di Hilbert–Schmidt a confronto",
        "Esercizio 5. Fedeltà minima e distinguibilità",
        "Soluzione 5. Distanze diverse a parità di fedeltà",
        "Lo stato del qubit dopo la misura",
        "Stesse statistiche di misura e stati finali diversi",
        "Il disturbo prodotto da un filtro proiettivo",
        "Il filtro a radice quadrata",
        "Lo stato condizionato alla trasmissione",
        "Il lemma della misura delicata",
        "Fedeltà fra lo stato iniziale e quello accettato",
        "Il limite al disturbo nel ramo accettato",
        "Il disturbo dipende dallo strumento di misura",
        "La normalizzazione dei rami di probabilità positiva",
        "La traccia dello stato prima della normalizzazione",
        "Il limite di Wilde per il ramo non normalizzato",
        "L’intensità di una misura binaria",
        "Lo stato misto condizionato all’esito positivo",
        "Lo stato medio quando si ignora l’esito",
        "Intensità della misura e perdita di coerenza",
        "Esercizio 6. Due letture successive",
        "Soluzione 6. La probabilità del secondo esito",
        "Copie dello stesso stato e lettere indipendenti",
        "Il prodotto tensoriale di due copie",
        "La probabilità di successo con più copie",
        "Il guadagno al crescere del numero di copie",
        "La decisione a maggioranza su tre copie",
        "Decisione a maggioranza e misura ottima",
        "Quattro copie per superare il 99 per cento",
        "Il canale depolarizzante",
        "Le matrici densità dopo la sostituzione casuale",
        "La perdita di coerenza nella base Z",
        "La contrattività della distanza di traccia",
        "Probabilità di successo e informazione acquisita",
        "L’entropia binaria",
        "L’informazione mutua fra lettera ed esito",
        "Lo spettro dello stato medio della sorgente",
        "Entropia di von Neumann e quantità di Holevo",
        "Lo spettro di un blocco di quattro segnali",
        "La compressione di quattro segnali in tre qubit",
        "Esercizio 7. Maggioranza e decodifica di una stringa",
        "Soluzione 7. Errori per lettera e per stringa",
        "Discriminazione fra l’identità e la porta X",
        "Gli autostati di X producono uscite indistinguibili",
        "Identità e rotazione di fase a confronto",
        "La sonda ottima per rilevare una rotazione di fase",
        "La distanza fra canali con un sistema di riferimento",
        "Sostituzione completa senza qubit di riferimento",
        "Una coppia di Bell come sonda",
        "Ottimalità della sonda di Bell per la sostituzione",
        "Esercizio 8. Un guasto intermittente",
        "Soluzione 8. Il vantaggio del qubit di riferimento",
        "Il trasferimento dell’informazione all’ambiente",
        "Guida alla lettura",
        "Esercizi e soluzioni",
        "Fonti e convenzioni"
      ],
      "capitoli": [
        {
          "inizio": 2,
          "titolo": "Discriminazione fra due stati di un qubit",
          "codice": "01"
        },
        {
          "inizio": 19,
          "titolo": "Probabilità degli esiti nella base X",
          "codice": "02"
        },
        {
          "inizio": 37,
          "titolo": "Effetti e misure generalizzate",
          "codice": "03"
        },
        {
          "inizio": 57,
          "titolo": "Probabilità iniziali nel rapporto di nove a uno",
          "codice": "04"
        },
        {
          "inizio": 77,
          "titolo": "Fedeltà rispetto a uno stato puro",
          "codice": "05"
        },
        {
          "inizio": 97,
          "titolo": "Lo stato del qubit dopo la misura",
          "codice": "06"
        },
        {
          "inizio": 115,
          "titolo": "Copie dello stesso stato e lettere indipendenti",
          "codice": "07"
        },
        {
          "inizio": 135,
          "titolo": "Discriminazione fra l’identità e la porta X",
          "codice": "08"
        }
      ],
      "parti": [
        {
          "inizio": 1,
          "titolo": "La decisione",
          "codice": "01",
          "etichetta": "CAPITOLO 01"
        },
        {
          "inizio": 19,
          "titolo": "La base di misura",
          "codice": "02",
          "etichetta": "CAPITOLO 02"
        },
        {
          "inizio": 37,
          "titolo": "Il limite di Helstrom",
          "codice": "03",
          "etichetta": "CAPITOLO 03"
        },
        {
          "inizio": 57,
          "titolo": "Probabilità iniziali e stati misti",
          "codice": "04",
          "etichetta": "CAPITOLO 04"
        },
        {
          "inizio": 77,
          "titolo": "Distanza e fedeltà",
          "codice": "05",
          "etichetta": "CAPITOLO 05"
        },
        {
          "inizio": 97,
          "titolo": "Misura e disturbo",
          "codice": "06",
          "etichetta": "CAPITOLO 06"
        },
        {
          "inizio": 115,
          "titolo": "Copie e rumore",
          "codice": "07",
          "etichetta": "CAPITOLO 07"
        },
        {
          "inizio": 135,
          "titolo": "Distinguere due canali",
          "codice": "08",
          "etichetta": "CAPITOLO 08"
        }
      ],
      "titoloIndice": "Indice degli otto capitoli",
      "ultimaVoce": "Fonti e convenzioni"
    },
    {
      "numero": 10,
      "titolo": "Canali quantistici, ambiente e purificazione",
      "introduzione": "Se l’atomo ha probabilità iniziale 1/2 di essere eccitato e la probabilità di decadimento è 0,36, l’eccitazione rimane all’atomo con probabilità 0,32 e passa al campo con probabilità 0,18. Le due uscite della stessa interazione consentono di confrontare le misure sui singoli qubit con il test di Bell sulla memoria.",
      "pdf": "Slide/Modulo_10/Modulo_10.pdf",
      "inglese": {
        "titolo": "Quantum channels, environment, and purification",
        "pdf": "Slide/Modulo_10/Modulo_10_en.pdf",
        "parti": [
          "System and environment",
          "Kraus operators",
          "Complete positivity",
          "The Choi matrix",
          "Purification",
          "Isometric dilation",
          "The complementary channel",
          "Channel fidelity"
        ],
        "lezioni": {
          "M10.01": {
            "titolo": "The excitation and the two wires",
            "verifica": [
              "An excited qubit decays with probability 0.36. Using system–environment order and the phase convention in the slides, find the amplitudes of |10⟩ and |01⟩.",
              "The survival probability is 1 − 0.36 = 0.64. The amplitudes are √0.64 = 0.8 and √0.36 = 0.6. The state 0.8|10⟩ + 0.6|01⟩ is normalized because 0.8² + 0.6² = 1. These values assume an initially excited qubit."
            ]
          },
          "M10.02": {
            "titolo": "The partial trace",
            "verifica": [
              "Why does Bob see a mixture when the pair is pure?",
              "Environment labels 0 and 1 are orthogonal. Tracing out E removes the cross term. The local purity is 0.36² + 0.64² = 0.5392."
            ]
          },
          "M10.03": {
            "titolo": "An input in superposition",
            "verifica": [
              "For input |+⟩, what are the excited-state populations of B and E?",
              "The initial population is 0.5. Bob retains 0.64 × 0.5 = 0.32 and the field receives 0.36 × 0.5 = 0.18."
            ]
          },
          "M10.04": {
            "titolo": "From labels to Kraus matrices",
            "verifica": [
              "How do you check trace preservation?",
              "Sum the products K†K. Their diagonals (1, 0.64) and (0, 0.36) add to (1, 1). The off-diagonal entries vanish."
            ]
          },
          "M10.05": {
            "titolo": "Coherence, the Bloch sphere and the adjoint map",
            "verifica": [
              "What happens to coherence 0.2 − 0.3i under damping of 0.36?",
              "The square root of the survival probability is 0.8. Scaling both components gives 0.16 − 0.24i."
            ]
          },
          "M10.06": {
            "titolo": "Phase errors and relaxation",
            "verifica": [
              "Do two independent 20% damping steps cause a 40% loss?",
              "Each interval preserves 80% of the previous population. Final survival is 0.8² = 0.64, so the loss is 36%."
            ]
          },
          "M10.07": {
            "titolo": "Mixtures and transposition",
            "verifica": [
              "How does transposition change a Bloch vector?",
              "The entry (x − iy)/2 becomes (x + iy)/2. Only y changes sign, preserving the length."
            ]
          },
          "M10.08": {
            "titolo": "The Bell pair test",
            "verifica": [
              "What weight does the singlet have after partial transposition of Φ⁺?",
              "The middle block swaps 01 and 10 and halves the amplitudes. The singlet changes sign and has eigenvalue −1/2. This negative weight rules out a physical channel."
            ]
          },
          "M10.09": {
            "titolo": "The uniform noise threshold",
            "verifica": [
              "How much transposition can a mixture with maximally mixed replacement contain?",
              "The singlet weight is (1 − 3η)/4, requiring η ≤ 1/3. At the boundary, equally likely I, X and Z suffice."
            ]
          },
          "M10.10": {
            "titolo": "Block structure and Choi normalization",
            "verifica": [
              "Does a qubit channel’s Choi matrix have trace one or two?",
              "With an unnormalized vector the trace is two. The physical probe state is J/2. To check trace preservation, verify that tracing J over B gives the identity."
            ]
          },
          "M10.11": {
            "titolo": "From the spectrum to the operators",
            "verifica": [
              "J has eigenvalues 1.64, 0.36 and two zeros. What is the minimum number of Kraus operators?",
              "The rank is two. Each eigenvector scaled by the square root of its positive eigenvalue gives one operator. One vector alone would give rank at most one."
            ]
          },
          "M10.12": {
            "titolo": "Tomography with four inputs",
            "verifica": [
              "The positive outcome frequencies are 0.5 in X and 0.9 in Y. Find the coherence.",
              "Compute x = 2 × 0.5 − 1 = 0 and y = 2 × 0.9 − 1 = 0.8. The upper right entry is (x − iy)/2 = −0.4i."
            ]
          },
          "M10.13": {
            "titolo": "A pair for a mixed state",
            "verifica": [
              "How do you prepare a diagonal reduced state with weights 0.8 and 0.2?",
              "Assign amplitudes √0.8 and √0.2 to 00 and 11. Tracing out the first register removes coherence between the labels."
            ]
          },
          "M10.14": {
            "titolo": "Schmidt decomposition and reference dimension",
            "verifica": [
              "What ancilla dimension purifies a state with spectrum 0.7, 0.2, 0.1 and 0?",
              "The three positive weights require three orthogonal labels. A purification with three Schmidt terms attains this minimum."
            ]
          },
          "M10.15": {
            "titolo": "Uhlmann’s theorem and state fidelity",
            "verifica": [
              "Find the fidelity between a diagonal state with weights 0.8 and 0.2 and I/2.",
              "Align the labels. The sum √0.4 + √0.1 equals 3/√10 and its square is 0.9."
            ]
          },
          "M10.16": {
            "titolo": "From the Kraus sum to an isometry",
            "verifica": [
              "Why is an isometry from two to four dimensions not unitary?",
              "V†V is the two-dimensional identity. VV† projects onto a two-dimensional subspace and has trace two instead of four."
            ]
          },
          "M10.17": {
            "titolo": "Environmental bases and instruments",
            "verifica": [
              "For input |+⟩ and damping 0.36, what is the probability of + in an X measurement on E?",
              "Add the two branch columns and divide by √2 to obtain (0.8, 0.4). The weight is 0.8² + 0.4² = 0.8."
            ]
          },
          "M10.18": {
            "titolo": "Path marking and correction",
            "verifica": [
              "With real label overlap 0.6, how often do we recover the initial |+⟩?",
              "Coherence drops from 0.5 to 0.3. Adding it to 0.5 gives probability 0.8."
            ]
          },
          "M10.19": {
            "titolo": "The complementary channel",
            "verifica": [
              "Which channel describes E when Bob’s damping parameter is 0.36?",
              "E retains 36% of the excitation. Its damping parameter is 1 − 0.36 = 0.64. Coherence is multiplied by 0.6."
            ]
          },
          "M10.20": {
            "titolo": "Degradability and simulation",
            "verifica": [
              "How can you obtain E’s output from Bob’s at damping 0.36?",
              "The second step must preserve 0.36/0.64 = 0.5625 of the excitation. Set the additional damping to 0.4375."
            ]
          },
          "M10.21": {
            "titolo": "A flagged loss",
            "verifica": [
              "At erasure probability 0.25, how do you reduce 750 received symbols to 250 on average?",
              "Keep each received symbol with probability 250/750 = 1/3. Erase it with probability 2/3 and preserve existing erasure flags."
            ]
          },
          "M10.22": {
            "titolo": "Entanglement fidelity",
            "verifica": [
              "For the damping example, find the entanglement fidelity on I/2.",
              "The Kraus operators have traces 1.8 and 0. Divide the sum of their squared magnitudes by four to get 0.81."
            ]
          },
          "M10.23": {
            "titolo": "Bell measurement and the uniform average",
            "verifica": [
              "How do 810 successful Bell tests in a thousand trials translate into average qubit fidelity?",
              "Estimate entanglement fidelity as 0.81. Substituting gives (2 × 0.81 + 1)/3 ≈ 0.87333."
            ]
          },
          "M10.24": {
            "titolo": "Two errors with the same average",
            "verifica": [
              "After two applications, what distinguishes the rotation from the random Z in the example?",
              "The rotation doubles the angle and gives (1 + 0.28)/2 = 0.64. Two independent uses restore the original sign with zero flips (0.9² = 0.81) or two flips (0.1² = 0.01), totaling 0.81 + 0.01 = 0.82."
            ]
          }
        },
        "introduzione": "If the initial excited population is 1/2 and the decay probability is 0.36, the excitation remains in the atom with probability 0.32 and passes to the field with probability 0.18. We compare measurements on individual qubits with a Bell measurement that tests the memory."
      },
      "pagine": 144,
      "edizione": "Ars Computandi Quantica",
      "lezioni": [
        {
          "id": "M10.01",
          "titolo": "L’eccitazione e i due fili",
          "da": 1,
          "a": 6,
          "letture": [
            "w4.7"
          ],
          "approfondimenti": [
            "w4.3",
            "w5.2"
          ]
        },
        {
          "id": "M10.02",
          "titolo": "La traccia parziale",
          "da": 7,
          "a": 11,
          "letture": [
            "w4.3"
          ],
          "approfondimenti": [
            "w4.2",
            "w5.1"
          ]
        },
        {
          "id": "M10.03",
          "titolo": "Un ingresso in sovrapposizione",
          "da": 12,
          "a": 18,
          "letture": [
            "w5.2"
          ],
          "approfondimenti": [
            "w4.3",
            "w4.7"
          ]
        },
        {
          "id": "M10.04",
          "titolo": "Dalle etichette alle matrici di Kraus",
          "da": 19,
          "a": 23,
          "letture": [
            "w4.4"
          ],
          "approfondimenti": [
            "w5.2",
            "w4.7"
          ]
        },
        {
          "id": "M10.05",
          "titolo": "Coerenza, sfera di Bloch e aggiunta",
          "da": 24,
          "a": 28,
          "letture": [
            "w4.4"
          ],
          "approfondimenti": [
            "w4.7",
            "w5.2"
          ]
        },
        {
          "id": "M10.06",
          "titolo": "Errori di fase e rilassamento",
          "da": 29,
          "a": 36,
          "letture": [
            "w4.7"
          ],
          "approfondimenti": [
            "w4.4",
            "w5.2"
          ]
        },
        {
          "id": "M10.07",
          "titolo": "Miscele e trasposizione",
          "da": 37,
          "a": 41,
          "letture": [
            "w4.4"
          ],
          "approfondimenti": [
            "w4.3",
            "w4.2"
          ]
        },
        {
          "id": "M10.08",
          "titolo": "La prova della coppia di Bell",
          "da": 42,
          "a": 48,
          "letture": [
            "w4.4"
          ],
          "approfondimenti": [
            "w4.3",
            "w5.1"
          ]
        },
        {
          "id": "M10.09",
          "titolo": "La soglia del rumore uniforme",
          "da": 49,
          "a": 54,
          "letture": [
            "w4.4"
          ],
          "approfondimenti": [
            "w4.7",
            "w5.2"
          ]
        },
        {
          "id": "M10.10",
          "titolo": "Blocchi e normalizzazione di Choi",
          "da": 55,
          "a": 59,
          "letture": [
            "w4.4"
          ],
          "approfondimenti": [
            "w4.3",
            "w5.2"
          ]
        },
        {
          "id": "M10.11",
          "titolo": "Dallo spettro agli operatori",
          "da": 60,
          "a": 66,
          "letture": [
            "w4.4"
          ],
          "approfondimenti": [
            "w5.2",
            "w4.3"
          ]
        },
        {
          "id": "M10.12",
          "titolo": "Tomografia con quattro ingressi",
          "da": 67,
          "a": 72,
          "letture": [
            "w4.4"
          ],
          "approfondimenti": [
            "w4.7",
            "w4.2"
          ]
        },
        {
          "id": "M10.13",
          "titolo": "Una coppia per uno stato misto",
          "da": 73,
          "a": 77,
          "letture": [
            "w5.1"
          ],
          "approfondimenti": [
            "w4.3",
            "w9.2"
          ]
        },
        {
          "id": "M10.14",
          "titolo": "Schmidt e dimensione del riferimento",
          "da": 78,
          "a": 83,
          "letture": [
            "w5.1"
          ],
          "approfondimenti": [
            "w4.3",
            "w5.2"
          ]
        },
        {
          "id": "M10.15",
          "titolo": "Uhlmann e fedeltà degli stati",
          "da": 84,
          "a": 90,
          "letture": [
            "w9.2"
          ],
          "approfondimenti": [
            "w5.1",
            "w9.5"
          ]
        },
        {
          "id": "M10.16",
          "titolo": "Dalla somma di Kraus all’isometria",
          "da": 91,
          "a": 96,
          "letture": [
            "w5.2"
          ],
          "approfondimenti": [
            "w4.4",
            "w5.1"
          ]
        },
        {
          "id": "M10.17",
          "titolo": "Basi ambientali e strumenti",
          "da": 97,
          "a": 101,
          "letture": [
            "w5.3"
          ],
          "approfondimenti": [
            "w5.2",
            "w5.4"
          ]
        },
        {
          "id": "M10.18",
          "titolo": "Marcatura dei cammini e correzione",
          "da": 102,
          "a": 108,
          "letture": [
            "w5.4"
          ],
          "approfondimenti": [
            "w5.2",
            "w4.7"
          ]
        },
        {
          "id": "M10.19",
          "titolo": "Il canale complementare",
          "da": 109,
          "a": 114,
          "letture": [
            "w5.2"
          ],
          "approfondimenti": [
            "w4.7",
            "w9.1"
          ]
        },
        {
          "id": "M10.20",
          "titolo": "Degradabilità e simulazione",
          "da": 115,
          "a": 120,
          "letture": [
            "w5.2"
          ],
          "approfondimenti": [
            "w9.1",
            "w4.7"
          ]
        },
        {
          "id": "M10.21",
          "titolo": "Una perdita segnalata",
          "da": 121,
          "a": 126,
          "letture": [
            "w4.7"
          ],
          "approfondimenti": [
            "w5.2",
            "w9.1"
          ]
        },
        {
          "id": "M10.22",
          "titolo": "Fedeltà di entanglement",
          "da": 127,
          "a": 131,
          "letture": [
            "w9.5"
          ],
          "approfondimenti": [
            "w9.2",
            "w5.1"
          ]
        },
        {
          "id": "M10.23",
          "titolo": "La misura di Bell e la media uniforme",
          "da": 132,
          "a": 136,
          "letture": [
            "w9.5"
          ],
          "approfondimenti": [
            "w4.4",
            "w9.2"
          ]
        },
        {
          "id": "M10.24",
          "titolo": "Due errori con la stessa media",
          "da": 137,
          "a": 144,
          "letture": [
            "w9.5"
          ],
          "approfondimenti": [
            "w4.7",
            "w9.2"
          ]
        }
      ],
      "titoli": [
        "Canali quantistici, ambiente e purificazione",
        "Il trasferimento dello stato con la porta SWAP",
        "Indice del modulo",
        "Il qubit di Bob e il campo elettromagnetico",
        "Probabilità di decadimento e ampiezze di transizione",
        "L’isometria del canale di decadimento",
        "La probabilità di decadimento all’uscita di Bob",
        "La matrice densità congiunta dell’atomo e del campo",
        "La traccia parziale sul registro ambientale",
        "La traccia parziale elemento per elemento",
        "Purezza dello stato congiunto e dello stato ridotto",
        "Il decadimento di una sovrapposizione",
        "I due contributi alla matrice ridotta",
        "La misura della coerenza nella base X",
        "Lo stato ridotto del campo",
        "Uguaglianza degli spettri del qubit e del campo",
        "Esercizio 1. Un segnale sbilanciato",
        "Soluzione 1. Popolazione iniziale e probabilità di emissione",
        "Gli operatori di Kraus dalle righe dell’isometria",
        "Dall’isometria alla somma di Kraus",
        "La condizione di conservazione della traccia",
        "Il ramo senza emissione",
        "Il ramo di emissione",
        "La legge del decadimento di ampiezza",
        "Una coerenza con parte immaginaria",
        "La deformazione della sfera di Bloch",
        "Unitalità e posizione del centro della sfera di Bloch",
        "La mappa aggiunta e le misure all’ingresso",
        "L’effetto di misura equivalente all’ingresso",
        "Il canale di inversione di bit",
        "Le statistiche in X e in Z dopo un errore di fase",
        "Visibilità e probabilità di inversione di fase",
        "La composizione di due canali di decadimento",
        "Il tempo di vita dello stato eccitato",
        "Esercizio 2. Il tempo di rilassamento",
        "Soluzione 2. Stima del tempo di rilassamento e verifica",
        "Mappe affini e miscele statistiche",
        "Due preparazioni della stessa matrice densità",
        "Il vincolo di affinità e la clonazione di stati puri",
        "Positività della trasposizione su un qubit",
        "La trasposizione sulla sfera di Bloch",
        "Il qubit di riferimento nella coppia di Bell",
        "Stati con le stesse statistiche locali",
        "La coppia di Bell e la miscela nella base X",
        "La trasposizione parziale sul secondo qubit",
        "L’autovalore negativo sul singoletto",
        "Il criterio di positività completa",
        "Positività completa della somma di Kraus",
        "Il decadimento di un qubit della coppia di Bell",
        "La sostituzione con rumore uniforme",
        "Soglia di rumore per la positività completa",
        "La realizzazione della mappa al valore di soglia",
        "Esercizio 3. Due valori del peso della trasposizione",
        "Soluzione 3. I pesi del singoletto e del sottospazio simmetrico",
        "La sonda di Bell e la matrice di Choi",
        "I quattro blocchi della matrice di Choi",
        "I blocchi diagonali del decadimento",
        "La coerenza nei blocchi fuori diagonale",
        "Le due tracce parziali della matrice di Choi",
        "I limiti del controllo sulla traccia totale",
        "Il calcolo dell’uscita dai blocchi di Choi",
        "Lo spettro della matrice di Choi del decadimento",
        "Gli operatori di Kraus dagli autovettori di Choi",
        "Il criterio di Choi per la positività completa",
        "Rango di Choi e numero minimo di operatori",
        "Tomografia con e senza qubit di riferimento",
        "La matrice di uscita dai conteggi in X, Y e Z",
        "Le risposte del canale agli operatori X e Y",
        "La ricostruzione dei blocchi fuori diagonale",
        "Fluttuazioni statistiche e positività della stima",
        "Esercizio 4. Tomografia di un canale di decadimento",
        "Soluzione 4. Dal dato allo spettro",
        "Purificazione di uno stato misto di qubit",
        "La preparazione con una rotazione e una CNOT",
        "Le correlazioni in X della coppia pura e della miscela",
        "La misura del riferimento nelle basi Z e X",
        "Gli stati condizionati sulla sfera di Bloch",
        "La purificazione nella base degli autovettori",
        "La matrice delle ampiezze e la dimensione del riferimento",
        "Matrici ridotte per ampiezze complesse",
        "La decomposizione di Schmidt",
        "La decomposizione di Schmidt dopo il decadimento",
        "Purificazioni ortogonali dello stesso stato",
        "Le isometrie fra purificazioni dello stesso stato",
        "La sovrapposizione fra purificazioni",
        "Il teorema di Uhlmann",
        "Il massimo della sovrapposizione e i valori singolari",
        "La fedeltà fra due stati di qubit non commutanti",
        "Esercizio 5. La fase relativa nella purificazione",
        "Soluzione 5. La correzione della fase sul riferimento",
        "Il registro degli indici di Kraus",
        "La dilatazione di Stinespring",
        "Il proiettore sull’immagine dell’isometria",
        "Il completamento della base ortonormale",
        "La porta completa e la sua inversa",
        "Un circuito con due porte controllate",
        "Un errore nella preparazione dell’ambiente",
        "Le famiglie di Kraus nelle basi Z e X",
        "La probabilità dell’esito positivo nella base X",
        "Lo strumento quantistico e le probabilità condizionate",
        "Un ambiente che registra il cammino",
        "Visibilità e prodotto scalare degli stati ambientali",
        "Etichette ortogonali e perdita di fase",
        "La perdita di coerenza con una porta Z controllata",
        "La misura in X e l’informazione sul cammino",
        "Il recupero dello stato con un bit classico",
        "Esercizio 6. Un errore nel messaggio di correzione",
        "Soluzione 6. Una fase residua",
        "Il canale complementare",
        "La matrice dell’ambiente dagli operatori di Kraus",
        "Il canale complementare del decadimento",
        "Distinguibilità degli stati più e meno in B ed E",
        "Discriminazione nelle basi X e Z",
        "Correlazioni fra le misure su B ed E",
        "La degradabilità del canale di decadimento",
        "Il parametro del secondo decadimento",
        "Necessità della soglia di degradabilità",
        "La regione di antidegradabilità",
        "Uscite locali identiche e divieto di clonazione",
        "La segnalazione della perdita di un qubit",
        "L’isometria del canale di cancellazione",
        "Le matrici di uscita con il simbolo di cancellazione",
        "La simulazione del complemento per cancellazione",
        "La probabilità di successo con perdita segnalata",
        "Esercizio 7. La simulazione a partire dall’ambiente",
        "Soluzione 7. La probabilità di cancellazione aggiuntiva",
        "La fedeltà di una memoria quantistica",
        "La fedeltà minima del canale di decadimento",
        "La fedeltà di entanglement",
        "La fedeltà di entanglement in forma di Kraus",
        "Fedeltà in funzione della probabilità di decadimento",
        "La misura di Bell con CNOT e Hadamard",
        "Le probabilità dei quattro esiti di Bell",
        "La media su tutti gli ingressi puri",
        "La media sui sei stati degli assi di Bloch",
        "Fedeltà media e fedeltà di entanglement",
        "Canali diversi con la stessa fedeltà media",
        "Rotazione di fase e inversione casuale a confronto",
        "Due applicazioni successive dei canali di fase",
        "Esercizio 8. La stima del decadimento con la sonda di Bell",
        "Soluzione 8. Fedeltà media e spettro della coppia",
        "Guida alla lettura",
        "Esercizi e soluzioni",
        "Fonti e convenzioni"
      ],
      "capitoli": [
        {
          "inizio": 2,
          "titolo": "Il trasferimento dello stato con la porta SWAP",
          "codice": "01"
        },
        {
          "inizio": 19,
          "titolo": "Gli operatori di Kraus dalle righe dell’isometria",
          "codice": "02"
        },
        {
          "inizio": 37,
          "titolo": "Mappe affini e miscele statistiche",
          "codice": "03"
        },
        {
          "inizio": 55,
          "titolo": "La sonda di Bell e la matrice di Choi",
          "codice": "04"
        },
        {
          "inizio": 73,
          "titolo": "Purificazione di uno stato misto di qubit",
          "codice": "05"
        },
        {
          "inizio": 91,
          "titolo": "Il registro degli indici di Kraus",
          "codice": "06"
        },
        {
          "inizio": 109,
          "titolo": "Il canale complementare",
          "codice": "07"
        },
        {
          "inizio": 127,
          "titolo": "La fedeltà di una memoria quantistica",
          "codice": "08"
        }
      ],
      "parti": [
        {
          "inizio": 1,
          "titolo": "Sistema e ambiente",
          "codice": "01",
          "etichetta": "CAPITOLO 01"
        },
        {
          "inizio": 19,
          "titolo": "Operatori di Kraus",
          "codice": "02",
          "etichetta": "CAPITOLO 02"
        },
        {
          "inizio": 37,
          "titolo": "Positività completa",
          "codice": "03",
          "etichetta": "CAPITOLO 03"
        },
        {
          "inizio": 55,
          "titolo": "Matrice di Choi",
          "codice": "04",
          "etichetta": "CAPITOLO 04"
        },
        {
          "inizio": 73,
          "titolo": "Purificazione",
          "codice": "05",
          "etichetta": "CAPITOLO 05"
        },
        {
          "inizio": 91,
          "titolo": "Dilatazione isometrica",
          "codice": "06",
          "etichetta": "CAPITOLO 06"
        },
        {
          "inizio": 109,
          "titolo": "Canale complementare",
          "codice": "07",
          "etichetta": "CAPITOLO 07"
        },
        {
          "inizio": 127,
          "titolo": "Fedeltà di un canale",
          "codice": "08",
          "etichetta": "CAPITOLO 08"
        }
      ],
      "titoloIndice": "Indice degli otto capitoli",
      "ultimaVoce": "Fonti e convenzioni"
    },
    {
      "numero": 11,
      "titolo": "Entropia, correlazioni e recupero",
      "introduzione": "Per una sorgente binaria uniforme con errori simmetrici di probabilità 0,1, Bob legge correttamente nove simboli su dieci e riceve in media circa 0,531 bit di informazione per simbolo. La tabella dei conteggi introduce l’entropia di Shannon. Nei sistemi quantistici, il confronto fra registri permette di studiare le correlazioni e il recupero di Petz.",
      "pdf": "Slide/Modulo_11/Modulo_11.pdf",
      "inglese": {
        "titolo": "Entropy, correlations, and recovery",
        "pdf": "Slide/Modulo_11/Modulo_11_en.pdf",
        "parti": [
          "Shannon entropy",
          "Classical information",
          "Von Neumann entropy",
          "Conditional entropy",
          "Correlations and mutual information",
          "Relative entropy",
          "Strong subadditivity",
          "Petz recovery"
        ],
        "lezioni": {
          "M11.01": {
            "titolo": "Information content of an event",
            "verifica": [
              "How much information does a double click carry for independent detectors with click probabilities 1/4 and 1/8?",
              "The joint probability is 1/32. The base-two logarithm of 32 is 5, or 2 + 3 bits."
            ]
          },
          "M11.02": {
            "titolo": "Expectation and binary uncertainty",
            "verifica": [
              "How much does a rare letter appearing 20% of the time contribute to entropy?",
              "Its information content is log₂ 5 ≈ 2.32193 bits. Its contribution is 0.2 × 2.32193 ≈ 0.46439 bits."
            ]
          },
          "M11.03": {
            "titolo": "Prefix codes and blocks",
            "verifica": [
              "Two-letter blocks cost 1.56 bits on average. How many bits do 800 letters require on average?",
              "There are 800/2 = 400 blocks. The expected length is 400 × 1.56 = 624 bits, saving 176 over one bit per letter."
            ]
          },
          "M11.04": {
            "titolo": "From counts to conditional probabilities",
            "verifica": [
              "Among 500 zero readings there are 50 errors. How much uncertainty remains about the transmitted letter?",
              "The conditional probability of a one is 50/500 = 0.1. The binary entropy is about 0.46900 bits."
            ]
          },
          "M11.05": {
            "titolo": "Sources and the symmetric channel",
            "verifica": [
              "With 25% ones and a symmetric error rate of 10%, find the mutual information.",
              "The output frequency of one is 0.75 × 0.1 + 0.25 × 0.9 = 0.3. Subtract h₂(0.1) from h₂(0.3) to obtain about 0.41230 bits."
            ]
          },
          "M11.06": {
            "titolo": "Cascaded channels and erasure",
            "verifica": [
              "Two independent flips have probabilities 0.1 and 0.2. What is the overall error rate?",
              "Count cases with exactly one flip. Their total is 0.1 × 0.8 + 0.9 × 0.2 = 0.26."
            ]
          },
          "M11.07": {
            "titolo": "Measurement entropy and state entropy",
            "verifica": [
              "Why does pure |+⟩ give one bit of entropy in a Z measurement?",
              "Each outcome has weight 1/2. The state itself has eigenvalues 1 and 0, so its von Neumann entropy is zero."
            ]
          },
          "M11.08": {
            "titolo": "Bloch radius and spectrum",
            "verifica": [
              "Find the eigenvalues of a state with Bloch radius 0.6.",
              "Halve 1 + 0.6 and 1 − 0.6. The results are 0.8 and 0.2, with entropy about 0.72193 bits."
            ]
          },
          "M11.09": {
            "titolo": "Phase loss and concavity",
            "verifica": [
              "A state with equal populations 0.5 and coherence 0.3 loses its coherence. By how much does entropy increase?",
              "The spectrum changes from (0.8, 0.2) to equal weights. The increase is 1 − 0.72193 ≈ 0.27807 bits."
            ]
          },
          "M11.10": {
            "titolo": "Three sources with identical marginals",
            "verifica": [
              "How do X measurements distinguish the mixture of 00 and 11 from a Bell pair?",
              "For Φ⁺ the signs always agree. For each mixture component they agree in two of four cases, giving probability 1/2."
            ]
          },
          "M11.11": {
            "titolo": "The sign of conditional entropy",
            "verifica": [
              "A pure pair has Schmidt coefficients √0.8 and √0.2. Find S(A|B).",
              "The pair has zero entropy and B has entropy h₂(0.2). Their difference is about −0.72193 bits."
            ]
          },
          "M11.12": {
            "titolo": "Noise and entropy bounds",
            "verifica": [
              "What are the Bell weights of Φ⁺ mixed with 20% uniform noise?",
              "Noise contributes 0.2/4 = 0.05 in each Bell direction. The first weight is 0.85 and the other three are 0.05 each."
            ]
          },
          "M11.13": {
            "titolo": "Correlations and classical registers",
            "verifica": [
              "Why does a Bell pair have two bits of mutual information?",
              "Each reduced state has one bit of entropy and the pure pair has zero. Thus 1 + 1 − 0 = 2."
            ]
          },
          "M11.14": {
            "titolo": "The Holevo quantity and readout",
            "verifica": [
              "How much information does the Helstrom measurement lose for two equally likely signals of overlap 0.6 compared with the Holevo quantity?",
              "The Holevo quantity is h₂(0.2). The measurement gives 1 − h₂(0.1). Subtracting before rounding yields about 0.19092 bits."
            ]
          },
          "M11.15": {
            "titolo": "Coherent information and the environment",
            "verifica": [
              "For a Bell probe and damping 0.36, which entropies do you subtract?",
              "Bob receives population 0.32 and the field 0.18. The difference h₂(0.32) − h₂(0.18) is about 0.22430 bits."
            ]
          },
          "M11.16": {
            "titolo": "The cost of a misspecified model",
            "verifica": [
              "What is the extra cost of a uniform model for a source with weights 0.8 and 0.2?",
              "The uniform model assigns one bit per letter. Subtract h₂(0.2) to obtain about 0.27807 bits per letter."
            ]
          },
          "M11.17": {
            "titolo": "Coarse-graining and loss of information",
            "verifica": [
              "When does grouping letters preserve divergence?",
              "For finite divergence, the two conditional distributions within every group of positive P weight must coincide. The weight ratios are then constant within each such group on the relevant support."
            ]
          },
          "M11.18": {
            "titolo": "Quantum relative entropy",
            "verifica": [
              "Does an identical list of eigenvalues guarantee zero divergence?",
              "No. Rotate the diagonal state of weights 0.8 and 0.2 with a Hadamard. The divergence from the original to the rotated state is 0.6 bits."
            ]
          },
          "M11.19": {
            "titolo": "Strong subadditivity",
            "verifica": [
              "How much information does C add about A given B in the chain with two independent errors?",
              "Given B, the probabilities of A and C factorize. The two noise terms cancel, leaving zero conditional mutual information."
            ]
          },
          "M11.20": {
            "titolo": "Parity and the GHZ state",
            "verifica": [
              "Independent fair bits A and C have parity B. Find their mutual information conditional on B.",
              "B leaves one bit of uncertainty about A. Knowing B and C determines A through parity. The difference is one bit."
            ]
          },
          "M11.21": {
            "titolo": "Reconstructing correlations",
            "verifica": [
              "Does copying B in the Z basis from the GHZ marginal AB recreate the original state?",
              "It recreates an equal mixture of 000 and 111. Projection onto GHZ succeeds with probability 1/2 because coherence is missing."
            ]
          },
          "M11.22": {
            "titolo": "Classical recovery and Bayes’ rule",
            "verifica": [
              "Group ab has weight 0.75. The recovery coin selects a with probability 0.8. Which weights reappear?",
              "Multiply 0.75 by 0.8 and 0.2 to get 0.60 for a and 0.15 for b."
            ]
          },
          "M11.23": {
            "titolo": "The Petz map and its support",
            "verifica": [
              "How do you handle a zero eigenvalue in the inverse square root?",
              "Invert only positive square roots. Set the inverse to zero on the kernel and complete the channel by preparing a fixed state for weight outside the support."
            ]
          },
          "M11.24": {
            "titolo": "Fidelity of approximate recovery",
            "verifica": [
              "With 0.1 bits of conditional mutual information, what squared fidelity is guaranteed?",
              "There exists a recovery with fidelity at least 2 raised to −0.1, about 0.93303. The guarantee applies to a suitably chosen recovery map."
            ]
          }
        },
        "introduzione": "For a uniform binary source with symmetric error probability 0.1, Bob reads nine symbols out of ten correctly and gains about 0.531 bits of information per symbol. The table of joint counts introduces Shannon entropy. Comparing quantum registers leads to correlations and Petz recovery."
      },
      "pagine": 176,
      "edizione": "Ars Computandi Quantica",
      "lezioni": [
        {
          "id": "M11.01",
          "titolo": "Informazione di un evento",
          "da": 1,
          "a": 6,
          "letture": [
            "w10.1"
          ],
          "approfondimenti": [
            "w10.3",
            "w11.1"
          ]
        },
        {
          "id": "M11.02",
          "titolo": "Media e incertezza binaria",
          "da": 7,
          "a": 12,
          "letture": [
            "w10.1"
          ],
          "approfondimenti": [
            "w10.7",
            "w11.1"
          ]
        },
        {
          "id": "M11.03",
          "titolo": "Codici a prefisso e blocchi",
          "da": 13,
          "a": 22,
          "letture": [
            "w10.1"
          ],
          "approfondimenti": [
            "w10.3",
            "w10.5"
          ]
        },
        {
          "id": "M11.04",
          "titolo": "Dai conteggi alle probabilità condizionate",
          "da": 23,
          "a": 28,
          "letture": [
            "w10.2"
          ],
          "approfondimenti": [
            "w10.3",
            "w10.4"
          ]
        },
        {
          "id": "M11.05",
          "titolo": "Sorgenti e canale simmetrico",
          "da": 29,
          "a": 36,
          "letture": [
            "w10.4"
          ],
          "approfondimenti": [
            "w10.2",
            "w10.7"
          ]
        },
        {
          "id": "M11.06",
          "titolo": "Canali in cascata e cancellazione",
          "da": 37,
          "a": 44,
          "letture": [
            "w10.7"
          ],
          "approfondimenti": [
            "w10.4",
            "w4.7"
          ]
        },
        {
          "id": "M11.07",
          "titolo": "Entropia di misura e dello stato",
          "da": 45,
          "a": 50,
          "letture": [
            "w11.1"
          ],
          "approfondimenti": [
            "w10.1",
            "w10.9"
          ]
        },
        {
          "id": "M11.08",
          "titolo": "Raggio di Bloch e spettro",
          "da": 51,
          "a": 56,
          "letture": [
            "w11.1"
          ],
          "approfondimenti": [
            "w4.3",
            "w11.2"
          ]
        },
        {
          "id": "M11.09",
          "titolo": "Perdita di fase e concavità",
          "da": 57,
          "a": 66,
          "letture": [
            "w11.9"
          ],
          "approfondimenti": [
            "w11.1",
            "w11.10"
          ]
        },
        {
          "id": "M11.10",
          "titolo": "Tre sorgenti con margini identici",
          "da": 67,
          "a": 72,
          "letture": [
            "w11.2"
          ],
          "approfondimenti": [
            "w11.1",
            "w4.3"
          ]
        },
        {
          "id": "M11.11",
          "titolo": "Il segno dell’entropia condizionata",
          "da": 73,
          "a": 79,
          "letture": [
            "w11.4"
          ],
          "approfondimenti": [
            "w11.3",
            "w5.1"
          ]
        },
        {
          "id": "M11.12",
          "titolo": "Rumore e limiti di entropia",
          "da": 80,
          "a": 88,
          "letture": [
            "w11.9"
          ],
          "approfondimenti": [
            "w11.4",
            "w11.5"
          ]
        },
        {
          "id": "M11.13",
          "titolo": "Correlazioni e registri classici",
          "da": 89,
          "a": 93,
          "letture": [
            "w11.6"
          ],
          "approfondimenti": [
            "w11.4",
            "w11.2"
          ]
        },
        {
          "id": "M11.14",
          "titolo": "Quantità di Holevo e lettura",
          "da": 94,
          "a": 101,
          "letture": [
            "w11.6"
          ],
          "approfondimenti": [
            "w10.9",
            "w13.3"
          ]
        },
        {
          "id": "M11.15",
          "titolo": "Informazione coerente e ambiente",
          "da": 102,
          "a": 110,
          "letture": [
            "w11.5"
          ],
          "approfondimenti": [
            "w5.2",
            "w13.5"
          ]
        },
        {
          "id": "M11.16",
          "titolo": "Costo di un modello sbagliato",
          "da": 111,
          "a": 117,
          "letture": [
            "w10.5"
          ],
          "approfondimenti": [
            "w10.1",
            "w10.7"
          ]
        },
        {
          "id": "M11.17",
          "titolo": "Raggruppamento e perdita di informazione",
          "da": 118,
          "a": 122,
          "letture": [
            "w10.7"
          ],
          "approfondimenti": [
            "w10.5",
            "w10.8"
          ]
        },
        {
          "id": "M11.18",
          "titolo": "Entropia relativa quantistica",
          "da": 123,
          "a": 132,
          "letture": [
            "w11.8"
          ],
          "approfondimenti": [
            "w11.9",
            "w12.1"
          ]
        },
        {
          "id": "M11.19",
          "titolo": "Subadditività forte",
          "da": 133,
          "a": 138,
          "letture": [
            "w11.7"
          ],
          "approfondimenti": [
            "w10.6",
            "w11.9"
          ]
        },
        {
          "id": "M11.20",
          "titolo": "Parità e stato GHZ",
          "da": 139,
          "a": 145,
          "letture": [
            "w10.6"
          ],
          "approfondimenti": [
            "w11.7",
            "w11.4"
          ]
        },
        {
          "id": "M11.21",
          "titolo": "Ricostruzione delle correlazioni",
          "da": 146,
          "a": 154,
          "letture": [
            "w11.9"
          ],
          "approfondimenti": [
            "w11.7",
            "w12.6"
          ]
        },
        {
          "id": "M11.22",
          "titolo": "Recupero classico e Bayes",
          "da": 155,
          "a": 159,
          "letture": [
            "w10.8"
          ],
          "approfondimenti": [
            "w10.5",
            "w12.3"
          ]
        },
        {
          "id": "M11.23",
          "titolo": "Mappa di Petz e supporto",
          "da": 160,
          "a": 166,
          "letture": [
            "w12.3"
          ],
          "approfondimenti": [
            "w11.8",
            "w12.1"
          ]
        },
        {
          "id": "M11.24",
          "titolo": "Fedeltà del recupero approssimato",
          "da": 167,
          "a": 176,
          "letture": [
            "w12.6"
          ],
          "approfondimenti": [
            "w12.1",
            "w9.2"
          ]
        }
      ],
      "titoli": [
        "Entropia, correlazioni e recupero",
        "Lo spettro della coppia dopo il decadimento",
        "Indice del modulo",
        "Il contenuto informativo di un esito",
        "L’informazione associata allo scatto di un rivelatore",
        "Additività dell’informazione per eventi indipendenti",
        "L’entropia di Shannon come informazione media",
        "Il contributo degli eventi di probabilità nulla",
        "I contributi dei due simboli all’entropia",
        "La curva dell’entropia binaria",
        "Il massimo dell’entropia binaria",
        "L’entropia degli esiti della misura sulla memoria",
        "Informazione e probabilità in un alfabeto di quattro lettere",
        "Un codice di lunghezza media pari all’entropia",
        "La codifica a blocchi di una sorgente binaria",
        "La lunghezza media per coppia e per simbolo",
        "L’entropia di due emissioni indipendenti",
        "L’arrotondamento delle lunghezze e il limite di Kraft",
        "Entropia massima su un alfabeto finito",
        "L’informazione sulla scelta della moneta",
        "Esercizio 1. Un alfabeto di cinque lettere",
        "Soluzione 1. Il risparmio rispetto al codice a lunghezza fissa",
        "Mille trasmissioni su un canale binario simmetrico",
        "Distribuzioni marginali uniformi e dipendenza statistica",
        "La distribuzione dell’ingresso dopo la lettura di zero",
        "L’entropia condizionata come media sulle colonne",
        "L’entropia congiunta di ingresso e uscita",
        "La regola della catena",
        "L’informazione mutua fra ingresso e uscita",
        "Informazione mutua e probabilità di inversione",
        "Effetto della distribuzione di ingresso a rumore fisso",
        "Le probabilità a posteriori per i due esiti",
        "Il calcolo delle due entropie condizionate",
        "Simmetria dell’informazione mutua",
        "La distribuzione ottima per il canale binario simmetrico",
        "Aumento dell’incertezza per un singolo esito",
        "Due canali in cascata",
        "La perdita di informazione nel secondo canale",
        "L’informazione trasmessa dal canale di cancellazione",
        "Probabilità di errore e informazione mutua",
        "La disuguaglianza di Fano per una sorgente binaria",
        "Codifica della sorgente binaria in stati ortogonali",
        "Esercizio 2. Le probabilità del canale dai conteggi",
        "Soluzione 2. Le due entropie condizionate",
        "Entropia delle misure in X e in Z sullo stesso stato puro",
        "La base che diagonalizza lo stato",
        "L’entropia di von Neumann",
        "Entropia di una miscela diagonale di due stati",
        "Diagonale e spettro dopo una porta di Hadamard",
        "Gli autovalori di un qubit dal determinante",
        "La distanza dal centro della sfera",
        "L’entropia in funzione del raggio di Bloch",
        "Il ruolo della coerenza a popolazioni costanti",
        "L’entropia del qubit con coerenza complessa",
        "Lo spettro dello stato medio del Modulo 09",
        "Entropia della sorgente, del qubit e della lettura",
        "La misura con entropia minima",
        "La misura in Z con esito ignorato",
        "Aumento di entropia per perdita di coerenza",
        "Riduzione dell’entropia locale per decadimento",
        "Concavità dell’entropia di von Neumann",
        "Supporto e rango di uno stato a tre livelli",
        "Due stati con la stessa purezza",
        "Continuità dell’entropia in prossimità di uno stato puro",
        "Esercizio 3. Lo spettro di una matrice con coerenza immaginaria",
        "Soluzione 3. Entropia prima e dopo la misura in Z",
        "Tre sorgenti con le stesse matrici ridotte",
        "Lo stato congiunto di due qubit indipendenti",
        "L’additività per stati prodotto",
        "La miscela di due lettere perfettamente correlate",
        "La coerenza della coppia di Bell",
        "La probabilità di accordo nella base X",
        "La definizione di entropia condizionata quantistica",
        "L’entropia condizionata nei tre stati della coppia",
        "L’entropia condizionata negativa della coppia di Bell",
        "Una coppia parzialmente entangled",
        "L’entropia condizionata e i pesi di Schmidt",
        "L’inversione casuale della fase nella coppia di Bell",
        "La dipendenza della coerenza dalla probabilità di inversione",
        "Il rumore uniforme su due qubit",
        "Il contributo dei tre autovalori minori",
        "Entropia condizionata positiva ed entanglement",
        "Il limite superiore dalla subadditività",
        "La disuguaglianza di Araki e Lieb",
        "La dualità dell’entropia condizionata",
        "La purificazione di una copia classica imperfetta",
        "Esercizio 4. Una miscela di due stati di Bell",
        "Soluzione 4. Una coerenza dimezzata",
        "L’informazione mutua di due sistemi quantistici",
        "Il limite dimensionale dell’informazione mutua",
        "Informazione mutua dopo un’inversione casuale di fase",
        "Il registro classico e lo stato quantistico associato",
        "Entropia di uno stato classico-quantistico",
        "La quantità di Holevo",
        "Tre sorgenti con lo stesso stato medio",
        "Due stati puri con sovrapposizione variabile",
        "La quantità di Holevo in funzione della sovrapposizione",
        "Dalla misura di Helstrom ai conteggi",
        "Informazione mutua dopo la misura di Helstrom",
        "Il limite di Holevo per due stati commutanti",
        "L’incertezza sulla lettera data la memoria quantistica",
        "L’informazione coerente",
        "Le entropie del qubit e dell’ambiente dopo il decadimento",
        "Informazione coerente e probabilità di decadimento",
        "Correlazioni del riferimento con Bob e con l’ambiente",
        "L’informazione coerente della memoria di pagina 2",
        "Informazione coerente del canale di cancellazione",
        "Il bilancio delle entropie con il 25 per cento di cancellazioni",
        "Esercizio 5. Confrontare due memorie",
        "Soluzione 5. Informazione coerente nelle due memorie",
        "Costo di codifica con una distribuzione errata",
        "L’entropia relativa classica",
        "I due contributi alla divergenza dal modello uniforme",
        "Il costo di codifica a distribuzioni scambiate",
        "Non negatività dell’entropia relativa",
        "Divergenza al bordo del supporto",
        "L’entropia come limite per i codici a prefisso",
        "Il raggruppamento di quattro lettere in due classi",
        "Il raggruppamento senza perdita di divergenza",
        "Distribuzioni diverse con la stessa uscita",
        "La perdita di divergenza nelle distribuzioni condizionate",
        "La perdita di informazione con un’unica uscita",
        "L’entropia relativa di due stati quantistici",
        "Due stati puri quasi coincidenti",
        "Stati con lo stesso spettro nelle basi Z e X",
        "La traccia del prodotto nella base Z",
        "La non negatività nel caso quantistico",
        "La concavità come conseguenza dell’entropia relativa",
        "La subadditività e il prodotto degli stati ridotti",
        "Dalla monotonia al limite di Holevo",
        "Esercizio 6. Entropia relativa nelle basi X e Z",
        "Soluzione 6. La perdita di divergenza nelle due basi",
        "L’informazione mutua condizionata",
        "La subadditività forte dalla monotonia",
        "Tre copie di un bit uniforme",
        "Due inversioni indipendenti in cascata",
        "L’indipendenza di A e C dato B",
        "Le quattro entropie della catena binaria",
        "Due bit indipendenti e la loro parità",
        "Un bit di correlazione dato il valore della parità",
        "Una parità affetta da errore",
        "Lo stato GHZ e le sue ridotte",
        "Il contributo del terzo qubit nello stato GHZ",
        "La fase di GHZ nel prodotto delle tre misure in X",
        "Informazione mutua condizionata per stati puri tripartiti",
        "Indipendenza del terzo registro e recupero da B",
        "Due coppie di Bell con un registro intermedio",
        "Il recupero locale della coppia RC",
        "Una condizione necessaria per il recupero",
        "La copia in base Z della ridotta di GHZ",
        "La fedeltà della copia rispetto allo stato GHZ",
        "L’entropia condizionata negativa come criterio di entanglement",
        "Esercizio 7. Sovrapposizione e miscela con pesi diversi da un mezzo",
        "Soluzione 7. La fedeltà della copia con pesi disuguali",
        "Il canale di recupero classico e la regola di Bayes",
        "Le probabilità di recupero nelle due classi",
        "Una sola matrice per ricostruire P e Q",
        "La divergenza prima e dopo il raggruppamento",
        "Due distribuzioni senza un recupero comune",
        "La formula quantistica di Petz",
        "L’inverso della radice sul supporto dello stato",
        "Positività completa e traccia nella mappa di Petz",
        "Il recupero dello stato di riferimento",
        "Condizione di recupero esatto del segnale",
        "La mappa di Petz per la perdita di coerenza in Z",
        "Il recupero del terzo registro",
        "Un limite per la fedeltà del recupero approssimato",
        "Le mappe di Petz ruotate",
        "Il recupero della parità rumorosa con una moneta equilibrata",
        "La fedeltà della distribuzione ricostruita",
        "Il confronto con il limite di Fawzi e Renner",
        "Esercizio 8. Recupero con parità rumorosa",
        "Soluzione 8. Fedeltà e limite inferiore",
        "Due emissioni indipendenti e la compressione nel Modulo 12",
        "Esercizi e soluzioni",
        "Fonti e convenzioni"
      ],
      "capitoli": [
        {
          "inizio": 2,
          "titolo": "Lo spettro della coppia dopo il decadimento",
          "codice": "01"
        },
        {
          "inizio": 23,
          "titolo": "Mille trasmissioni su un canale binario simmetrico",
          "codice": "02"
        },
        {
          "inizio": 45,
          "titolo": "Entropia delle misure in X e in Z sullo stesso stato puro",
          "codice": "03"
        },
        {
          "inizio": 67,
          "titolo": "Tre sorgenti con le stesse matrici ridotte",
          "codice": "04"
        },
        {
          "inizio": 89,
          "titolo": "L’informazione mutua di due sistemi quantistici",
          "codice": "05"
        },
        {
          "inizio": 111,
          "titolo": "Costo di codifica con una distribuzione errata",
          "codice": "06"
        },
        {
          "inizio": 133,
          "titolo": "L’informazione mutua condizionata",
          "codice": "07"
        },
        {
          "inizio": 155,
          "titolo": "Il canale di recupero classico e la regola di Bayes",
          "codice": "08"
        }
      ],
      "parti": [
        {
          "inizio": 1,
          "titolo": "Entropia di Shannon",
          "codice": "01",
          "etichetta": "CAPITOLO 01"
        },
        {
          "inizio": 23,
          "titolo": "Informazione classica",
          "codice": "02",
          "etichetta": "CAPITOLO 02"
        },
        {
          "inizio": 45,
          "titolo": "Entropia di von Neumann",
          "codice": "03",
          "etichetta": "CAPITOLO 03"
        },
        {
          "inizio": 67,
          "titolo": "Entropia condizionata",
          "codice": "04",
          "etichetta": "CAPITOLO 04"
        },
        {
          "inizio": 89,
          "titolo": "Correlazioni e informazione mutua",
          "codice": "05",
          "etichetta": "CAPITOLO 05"
        },
        {
          "inizio": 111,
          "titolo": "Entropia relativa",
          "codice": "06",
          "etichetta": "CAPITOLO 06"
        },
        {
          "inizio": 133,
          "titolo": "Subadditività forte",
          "codice": "07",
          "etichetta": "CAPITOLO 07"
        },
        {
          "inizio": 155,
          "titolo": "Recupero di Petz",
          "codice": "08",
          "etichetta": "CAPITOLO 08"
        }
      ],
      "titoloIndice": "Indice degli otto capitoli",
      "ultimaVoce": "Fonti e convenzioni"
    },
    {
      "numero": 12,
      "titolo": "Tipicità e compressione di Schumacher",
      "introduzione": "Con due lanci indipendenti e probabilità 0,8 di ottenere zero, un solo bit permette di ricostruire la coppia nell’80% dei casi. Il conteggio delle parole di quattro simboli prepara il passaggio a blocchi lunghi. Nella compressione di Schumacher, la fedeltà con un riferimento misura quanto bene la memoria conserva anche le correlazioni.",
      "pdf": "Slide/Modulo_12/Modulo_12.pdf",
      "inglese": {
        "titolo": "Typicality and Schumacher compression",
        "pdf": "Slide/Modulo_12/Modulo_12_en.pdf",
        "parti": [
          "Block codes",
          "Typicality",
          "Classical compression",
          "Quantum sources",
          "Typical subspaces",
          "Encoding and fidelity",
          "Schumacher’s theorem",
          "Case studies"
        ],
        "lezioni": {
          "M12.01": {
            "titolo": "From two coin tosses to a code",
            "verifica": [
              "If Bob keeps only the second toss and prepends a zero, when is he wrong?",
              "He fails on blocks 10 and 11. Their probabilities sum to 0.16 + 0.04 = 0.20."
            ]
          },
          "M12.02": {
            "titolo": "Word weight and class probability",
            "verifica": [
              "For p = 0.2, what is the total probability of four-symbol words containing two ones?",
              "There are 4 × 3 / 2 = 6 pairs of positions. Each word weighs 0.8² × 0.2² = 0.0256. The total mass is 0.1536."
            ]
          },
          "M12.03": {
            "titolo": "Available indices and optimal selection",
            "verifica": [
              "With three bits, what do we gain by storing eight words instead of five?",
              "We add three words of weight 0.0256 each. The gain is 0.0768, bringing success to 0.896."
            ]
          },
          "M12.04": {
            "titolo": "Information per symbol",
            "verifica": [
              "If p = 0.2 and three of ten symbols are ones, find L₁₀.",
              "Start with −log₂ 0.8. Adding 2 × 3/10 gives about 0.92193 bits per symbol."
            ]
          },
          "M12.05": {
            "titolo": "The weakly typical set",
            "verifica": [
              "Why does the band contain 175 words for ten symbols and δ = 0.2?",
              "For this source k ranges from 1 to 3. Add the 10, 45 and 120 choices of positions."
            ]
          },
          "M12.06": {
            "titolo": "Concentration and strong typicality",
            "verifica": [
              "Is an all-zero string typical for a fair coin?",
              "It is weakly typical because Lₙ = 1. Strong typicality with η = 0.2 requires the frequency of ones to lie between 0.4 and 0.6. Here it is zero."
            ]
          },
          "M12.07": {
            "titolo": "Dimensions and dictionary size",
            "verifica": [
              "Which index does the third word with two ones receive in the dictionary on page 40?",
              "The first ten indices are taken. Start at 10 and add offset 2 to get 12, or 00001100."
            ]
          },
          "M12.08": {
            "titolo": "Constructing the classical code",
            "verifica": [
              "How much space remains after assigning 176 words to an eight-bit memory?",
              "There are 256 − 176 = 80 slots left. For n = 10 and p = 0.2 the next 80 weights add about 0.03355."
            ]
          },
          "M12.09": {
            "titolo": "The Shannon limit",
            "verifica": [
              "Why does the error approach one at a fixed rate below H?",
              "Choose δ smaller than H − R. The mass outside the band tends to zero. The contribution inside is bounded by 2 raised to −n(H − R − δ), which also tends to zero."
            ]
          },
          "M12.10": {
            "titolo": "Preparations and the average state",
            "verifica": [
              "Why is the average coherence 0.24?",
              "The first projector has zero off-diagonal entry. The second has 0.6 × 0.8 = 0.48. Equal weighting gives 0.24."
            ]
          },
          "M12.11": {
            "titolo": "The spectral basis and phases",
            "verifica": [
              "How do you verify that u and v are orthogonal?",
              "Take the dot product of (2,1) and (1,−2) and divide by 5. The inner product is (2 − 2)/5 = 0."
            ]
          },
          "M12.12": {
            "titolo": "Purification and signal blocks",
            "verifica": [
              "If we prepare only the average state again, how often do the two labels differ?",
              "The labels become independent. The two mismatches have probabilities 0.8 × 0.2 and 0.2 × 0.8, totaling 0.32."
            ]
          },
          "M12.13": {
            "titolo": "Projectors and coherence",
            "verifica": [
              "What do Tr Π and Tr(Πρₙ) represent?",
              "The first counts retained directions. The second sums their weights. On page 75 they are 3 and 0.96 respectively."
            ]
          },
          "M12.14": {
            "titolo": "The typical region in state space",
            "verifica": [
              "How many qubits suffice for 175 orthogonal directions?",
              "Seven qubits provide 128 slots and eight provide 256. We need eight qubits."
            ]
          },
          "M12.15": {
            "titolo": "Dimension and optimal retained probability",
            "verifica": [
              "For four signals with p = 0.2, what is the largest mass in four directions?",
              "Take 0000 and three words containing one 1. The mass is 0.4096 + 3 × 0.1024 = 0.7168."
            ]
          },
          "M12.16": {
            "titolo": "A coherent index and the encoder",
            "verifica": [
              "Which indices preserve the relative phase in the example on page 94?",
              "The map sends uuuv to 001 and vuuu to 100. By linearity the coefficient i stays on the second term."
            ]
          },
          "M12.17": {
            "titolo": "Decoding and fidelity with the reference",
            "verifica": [
              "Why does the mass 0.8192 enter the fidelity twice?",
              "The branch probability and conditional fidelity both equal q. Their product is q² = 0.67108864. The discarded branch contributes zero in this code."
            ]
          },
          "M12.18": {
            "titolo": "Two reconstruction tests",
            "verifica": [
              "Why does the result for signal ab rise from 0.9216 to 0.9472?",
              "The discarded branch has weight 0.04. The replacement state passes the local test with probability 0.64, adding 0.0256."
            ]
          },
          "M12.19": {
            "titolo": "The theorem and its construction",
            "verifica": [
              "For q = 0.995, does the code reach fidelity of at least 0.99?",
              "Yes. Squaring 0.995 gives 0.990025, above the threshold."
            ]
          },
          "M12.20": {
            "titolo": "A bound from each branch",
            "verifica": [
              "Why is the rank of the operator product for a branch at most M?",
              "The first operator maps the block into an M-dimensional space. Its image under the second operator has dimension at most M."
            ]
          },
          "M12.21": {
            "titolo": "The strong converse and limiting cases",
            "verifica": [
              "For a maximally mixed source, what bound follows from m = n − 2?",
              "Each direction weighs 2 raised to −n. We keep 2 raised to n − 2 directions. Their mass of 1/4 bounds the fidelity from above."
            ]
          },
          "M12.22": {
            "titolo": "The zero and plus states",
            "verifica": [
              "What weight does the rare direction in Wilde’s source carry?",
              "The determinant is 1/8 and the trace is one. The smaller root is (1 − 1/√2)/2 ≈ 0.14645."
            ]
          },
          "M12.23": {
            "titolo": "Superposition and fidelity criteria",
            "verifica": [
              "For two equally likely pure states with overlap 0.8, find the compression limit.",
              "The eigenvalues are 0.9 and 0.1. The binary entropy of the smaller weight gives about 0.46900 qubits per signal."
            ]
          },
          "M12.24": {
            "titolo": "Simulation and logical pairs",
            "verifica": [
              "With twenty signals, sixteen qubits and p = 0.2, how many directions from class k = 7 fit?",
              "Of 65,536 slots, 60,460 are occupied. We can fit 5,076 of the 77,520 directions. The total mass is about 0.91688."
            ]
          }
        },
        "introduzione": "For two independent tosses with probability 0.8 of zero, one bit lets us reconstruct the pair 80% of the time. Counting four-symbol strings leads to the analysis of longer blocks. In Schumacher compression, fidelity with a reference tests how well the memory preserves correlations as well as the signal."
      },
      "pagine": 146,
      "edizione": "Ars Computandi Quantica",
      "lezioni": [
        {
          "id": "M12.01",
          "titolo": "Da due lanci a un codice",
          "da": 1,
          "a": 6,
          "letture": [
            "w2.1"
          ],
          "approfondimenti": [
            "w10.1",
            "w14.4"
          ]
        },
        {
          "id": "M12.02",
          "titolo": "Peso di una parola e massa della classe",
          "da": 7,
          "a": 11,
          "letture": [
            "w14.7"
          ],
          "approfondimenti": [
            "w2.1",
            "w14.1"
          ]
        },
        {
          "id": "M12.03",
          "titolo": "Indici disponibili e scelta ottima",
          "da": 12,
          "a": 18,
          "letture": [
            "w2.1"
          ],
          "approfondimenti": [
            "w14.4",
            "w15.1"
          ]
        },
        {
          "id": "M12.04",
          "titolo": "Informazione per simbolo",
          "da": 19,
          "a": 22,
          "letture": [
            "w14.2"
          ],
          "approfondimenti": [
            "w14.1",
            "w10.1"
          ]
        },
        {
          "id": "M12.05",
          "titolo": "La fascia di tipicità debole",
          "da": 23,
          "a": 28,
          "letture": [
            "w14.3"
          ],
          "approfondimenti": [
            "w14.2",
            "w14.4"
          ]
        },
        {
          "id": "M12.06",
          "titolo": "Concentrazione e tipicità forte",
          "da": 29,
          "a": 36,
          "letture": [
            "w14.7"
          ],
          "approfondimenti": [
            "w14.2",
            "w14.3"
          ]
        },
        {
          "id": "M12.07",
          "titolo": "Dimensioni e dizionario",
          "da": 37,
          "a": 42,
          "letture": [
            "w14.3"
          ],
          "approfondimenti": [
            "w14.2",
            "w14.4"
          ]
        },
        {
          "id": "M12.08",
          "titolo": "Costruzione del codice classico",
          "da": 43,
          "a": 46,
          "letture": [
            "w14.4"
          ],
          "approfondimenti": [
            "w2.1",
            "w14.3"
          ]
        },
        {
          "id": "M12.09",
          "titolo": "Il limite di Shannon",
          "da": 47,
          "a": 54,
          "letture": [
            "w14.4"
          ],
          "approfondimenti": [
            "w14.3",
            "w18.2"
          ]
        },
        {
          "id": "M12.10",
          "titolo": "Preparazioni e matrice media",
          "da": 55,
          "a": 59,
          "letture": [
            "w18.1"
          ],
          "approfondimenti": [
            "w11.1",
            "w15.1"
          ]
        },
        {
          "id": "M12.11",
          "titolo": "Base spettrale e fasi",
          "da": 60,
          "a": 64,
          "letture": [
            "w15.1"
          ],
          "approfondimenti": [
            "w11.1",
            "w18.1"
          ]
        },
        {
          "id": "M12.12",
          "titolo": "Purificazione e blocchi di segnali",
          "da": 65,
          "a": 72,
          "letture": [
            "w18.1"
          ],
          "approfondimenti": [
            "w9.2",
            "w15.1"
          ]
        },
        {
          "id": "M12.13",
          "titolo": "Proiettori e coerenza",
          "da": 73,
          "a": 78,
          "letture": [
            "w15.1"
          ],
          "approfondimenti": [
            "w14.3",
            "w18.1"
          ]
        },
        {
          "id": "M12.14",
          "titolo": "La fascia nello spazio degli stati",
          "da": 79,
          "a": 83,
          "letture": [
            "w15.1"
          ],
          "approfondimenti": [
            "w14.2",
            "w15.3"
          ]
        },
        {
          "id": "M12.15",
          "titolo": "Dimensione e massa ottima",
          "da": 84,
          "a": 90,
          "letture": [
            "w15.3"
          ],
          "approfondimenti": [
            "w15.1",
            "w18.2"
          ]
        },
        {
          "id": "M12.16",
          "titolo": "Indice coerente e codificatore",
          "da": 91,
          "a": 96,
          "letture": [
            "w18.1"
          ],
          "approfondimenti": [
            "w18.2",
            "w9.2"
          ]
        },
        {
          "id": "M12.17",
          "titolo": "Decodifica e fedeltà con il riferimento",
          "da": 97,
          "a": 102,
          "letture": [
            "w18.2"
          ],
          "approfondimenti": [
            "w9.2",
            "w15.1"
          ]
        },
        {
          "id": "M12.18",
          "titolo": "Due test di ricostruzione",
          "da": 103,
          "a": 108,
          "letture": [
            "w9.2"
          ],
          "approfondimenti": [
            "w18.1",
            "w18.2"
          ]
        },
        {
          "id": "M12.19",
          "titolo": "Il teorema e la costruzione",
          "da": 109,
          "a": 114,
          "letture": [
            "w18.2"
          ],
          "approfondimenti": [
            "w15.1",
            "w14.3"
          ]
        },
        {
          "id": "M12.20",
          "titolo": "Un limite da ogni ramo",
          "da": 115,
          "a": 120,
          "letture": [
            "w18.2"
          ],
          "approfondimenti": [
            "w15.1",
            "w18.1"
          ]
        },
        {
          "id": "M12.21",
          "titolo": "Converso forte e casi limite",
          "da": 121,
          "a": 126,
          "letture": [
            "w18.2"
          ],
          "approfondimenti": [
            "w14.4",
            "w15.1"
          ]
        },
        {
          "id": "M12.22",
          "titolo": "Gli stati zero e più",
          "da": 127,
          "a": 131,
          "letture": [
            "w18.3"
          ],
          "approfondimenti": [
            "w11.1",
            "w15.1"
          ]
        },
        {
          "id": "M12.23",
          "titolo": "Sovrapposizione e criteri di fedeltà",
          "da": 132,
          "a": 136,
          "letture": [
            "w18.4"
          ],
          "approfondimenti": [
            "w18.3",
            "w11.1"
          ]
        },
        {
          "id": "M12.24",
          "titolo": "Simulazione e coppie logiche",
          "da": 137,
          "a": 146,
          "letture": [
            "w15.3"
          ],
          "approfondimenti": [
            "w18.2",
            "w15.1"
          ]
        }
      ],
      "titoli": [
        "Tipicità e compressione di Schumacher",
        "La probabilità di ricostruire due simboli con un bit",
        "Indice del modulo",
        "La compressione a lunghezza fissa",
        "La ricostruzione del primo simbolo con uno zero",
        "Il costo della ricostruzione esatta",
        "La probabilità di una parola con k uni",
        "Le sei parole di quattro bit con due uni",
        "La probabilità di una parola e quella della sua classe",
        "Le cinque classi delle sedici parole di quattro bit",
        "Il costo in bit di un codice per cinque parole",
        "Tre parole in più nella stessa memoria",
        "Ottimalità del codice per le otto parole più probabili",
        "Capacità della memoria e probabilità di successo",
        "La memoria necessaria per il 90 per cento di successo",
        "Compressione degli esiti di una moneta equa",
        "Esercizio 1. Tre lanci in due bit",
        "Soluzione 1. Le quattro parole del codice a due bit",
        "La probabilità del blocco di soli zeri",
        "L’informazione associata allo zero e all’uno",
        "L’informazione per simbolo in un blocco di lunghezza n",
        "Due sequenze di dieci simboli con lo stesso tipo",
        "La fascia di tipicità debole",
        "Il numero di parole tipiche per dieci emissioni",
        "Probabilità totale delle parole tipiche",
        "Il costo e la probabilità di una fascia più stretta",
        "La varianza della frequenza relativa",
        "Il limite di Chebyshev per la probabilità di errore",
        "La stima di Chebyshev e la probabilità binomiale",
        "La proprietà di equipartizione asintotica",
        "Il rapporto fra le probabilità agli estremi della fascia",
        "I vincoli sulle frequenze nella tipicità forte",
        "Tipicità debole e forte per una moneta equa",
        "Gli estremi interi della fascia per otto simboli",
        "Esercizio 2. La fascia tipica per venti simboli",
        "Soluzione 2. Le classi con tre, quattro e cinque uni",
        "Il limite superiore al numero di parole tipiche",
        "Il limite inferiore al numero di parole tipiche",
        "Confronto fra i limiti e il conteggio esatto",
        "Il dizionario delle 175 parole tipiche",
        "La codifica e la decodifica della parola di indice 12",
        "La codifica dei blocchi atipici",
        "Il codice ottimo a otto bit per dieci simboli",
        "Raggiungibilità dei tassi superiori all’entropia",
        "Memoria ed errore per diecimila simboli",
        "Il tempo di raccolta per un errore al più dell’uno per cento",
        "Il successo del codice dentro e fuori l’insieme tipico",
        "Il converso forte per la compressione classica",
        "Il limite sul successo a 0,60 bit per simbolo",
        "Il teorema di codifica di sorgente di Shannon",
        "La memoria per le parole tipiche di cento simboli",
        "L’entropia di cento copie dello stesso bit",
        "Esercizio 3. Sette bit per dieci simboli",
        "Soluzione 3. Il guadagno dell’ottavo bit di memoria",
        "La sorgente di due segnali puri non ortogonali",
        "Compressione senza accesso alle etichette",
        "I proiettori sui due stati della sorgente",
        "La matrice densità media della sorgente",
        "Gli autovalori dello stato medio",
        "L’autovettore di peso maggiore",
        "Il secondo autovettore e la decomposizione spettrale",
        "Il segno relativo delle ampiezze nella base spettrale",
        "Le entropie della scelta, della misura e dello stato medio",
        "Due descrizioni dello stesso stato medio",
        "La purificazione della sorgente con un registro esterno",
        "La perdita di correlazione a stato locale invariato",
        "Lo spettro di due emissioni indipendenti",
        "Le quattro ampiezze di una coppia di segnali",
        "La perdita di fedeltà dopo una misura nella base spettrale",
        "Gli autovalori di un blocco di n segnali",
        "Esercizio 4. Due segnali con sovrapposizione 0,8",
        "Soluzione 4. La riduzione dell’entropia al crescere della sovrapposizione",
        "Il sottospazio generato dalle parole spettrali",
        "Ortogonalità e idempotenza dei due proiettori",
        "Dimensione e peso del sottospazio",
        "La proiezione della coppia di segnali su tre direzioni",
        "Lo stato normalizzato dopo la proiezione",
        "La coerenza dopo una misura di appartenenza",
        "Il proiettore tipico",
        "I limiti sulla dimensione del sottospazio tipico",
        "L’ordine fra operatori sul sottospazio tipico",
        "Il proiettore tipico per due emissioni",
        "Il sottospazio delle parole con un solo simbolo raro",
        "Cinque direzioni in tre qubit",
        "Le quattro direzioni selezionate dalla tipicità debole",
        "Il peso di un sottospazio di dimensione fissata",
        "Il proiettore di massa massima",
        "La massa di un proiettore di rango uno al variare dell’angolo",
        "Esercizio 5. Due memorie per cinque segnali",
        "Soluzione 5. La massa massima con tre e quattro qubit",
        "La fedeltà rispetto al riferimento",
        "La codifica coerente delle direzioni scelte",
        "Il dizionario per quattro segnali",
        "La fase relativa fra due parole del dizionario",
        "Il messaggio associato al ramo di scarto",
        "Gli operatori di Kraus del codificatore",
        "La decodifica degli indici non assegnati",
        "Il canale di codifica e decodifica",
        "Il quadrato della massa nella fedeltà con il riferimento",
        "Il contributo del ramo scartato",
        "Cinque e otto direzioni nella memoria di tre qubit",
        "La fedeltà con il riferimento per due emissioni",
        "La fedeltà dei singoli segnali dopo la decodifica",
        "Dal peso perso all’infedeltà",
        "I limiti sulla distanza di traccia",
        "Il numero di direzioni per una fedeltà del 90 per cento",
        "Esercizio 6. La fedeltà per cinque segnali",
        "Soluzione 6. La fedeltà ottenuta con quattro qubit",
        "Il teorema di compressione di Schumacher",
        "La dimensione della memoria per il sottospazio tipico",
        "Fedeltà della ricostruzione nel sottospazio tipico",
        "Una stima sufficiente per una fedeltà di almeno 0,99",
        "La probabilità della fascia da 20 a 60 su 200 emissioni",
        "La fascia da 30 a 50 con lo stesso blocco di 200 segnali",
        "Il vincolo di dimensione nel teorema converso",
        "Il supporto dell’uscita in ciascun ramo di Kraus",
        "Il limite sulla sovrapposizione di un singolo ramo",
        "Il limite comune ai rami e la fedeltà complessiva",
        "Limiti inferiore e superiore alla fedeltà ottima",
        "Il limite di fedeltà per quattro segnali in tre qubit",
        "Il converso forte per la compressione quantistica",
        "Il limite classico applicato alla fedeltà quantistica",
        "La convergenza al tasso limite con tolleranza decrescente",
        "Sorgenti pure e sorgenti massimamente miste",
        "Esercizio 7. Soglie di fedeltà per cinque emissioni",
        "Soluzione 7. Confronto delle tre soglie con i limiti",
        "La sorgente di Wilde negli stati zero e più",
        "La coerenza dello stato medio della sorgente di Wilde",
        "Gli autovalori e l’orientamento della base spettrale",
        "Il tasso di compressione della sorgente zero e più",
        "Il codice a tre qubit per quattro emissioni della sorgente di Wilde",
        "Il determinante dello stato medio di due segnali puri",
        "Il tasso in funzione della sovrapposizione",
        "L’effetto di probabilità di preparazione disuguali",
        "La compressione di una sorgente di qutrit",
        "Stato locale e purificazione di una sorgente mista",
        "Il calcolo della massa per classi di tipo",
        "Venti segnali in sedici qubit",
        "Il guadagno di fedeltà per ogni qubit aggiunto",
        "Lo spettro di tre segnali per diagonalizzazione diretta",
        "Conteggio degli uni su due coppie entangled",
        "Esercizio 8. La misura del numero di uni sul lato di Alice",
        "Soluzione 8. Una coppia di Bell logica",
        "Guida alla lettura e passaggio al Modulo 13",
        "Esercizi e soluzioni",
        "Fonti e convenzioni"
      ],
      "capitoli": [
        {
          "inizio": 2,
          "titolo": "La probabilità di ricostruire due simboli con un bit",
          "codice": "01"
        },
        {
          "inizio": 19,
          "titolo": "La probabilità del blocco di soli zeri",
          "codice": "02"
        },
        {
          "inizio": 37,
          "titolo": "Il limite superiore al numero di parole tipiche",
          "codice": "03"
        },
        {
          "inizio": 55,
          "titolo": "La sorgente di due segnali puri non ortogonali",
          "codice": "04"
        },
        {
          "inizio": 73,
          "titolo": "Il sottospazio generato dalle parole spettrali",
          "codice": "05"
        },
        {
          "inizio": 91,
          "titolo": "La fedeltà rispetto al riferimento",
          "codice": "06"
        },
        {
          "inizio": 109,
          "titolo": "Il teorema di compressione di Schumacher",
          "codice": "07"
        },
        {
          "inizio": 127,
          "titolo": "La sorgente di Wilde negli stati zero e più",
          "codice": "08"
        }
      ],
      "parti": [
        {
          "inizio": 1,
          "titolo": "Codici a blocchi",
          "codice": "01",
          "etichetta": "CAPITOLO 01"
        },
        {
          "inizio": 19,
          "titolo": "Tipicità",
          "codice": "02",
          "etichetta": "CAPITOLO 02"
        },
        {
          "inizio": 37,
          "titolo": "Compressione classica",
          "codice": "03",
          "etichetta": "CAPITOLO 03"
        },
        {
          "inizio": 55,
          "titolo": "Sorgenti quantistiche",
          "codice": "04",
          "etichetta": "CAPITOLO 04"
        },
        {
          "inizio": 73,
          "titolo": "Sottospazi tipici",
          "codice": "05",
          "etichetta": "CAPITOLO 05"
        },
        {
          "inizio": 91,
          "titolo": "Codifica e fedeltà",
          "codice": "06",
          "etichetta": "CAPITOLO 06"
        },
        {
          "inizio": 109,
          "titolo": "Teorema di Schumacher",
          "codice": "07",
          "etichetta": "CAPITOLO 07"
        },
        {
          "inizio": 127,
          "titolo": "Casi di studio",
          "codice": "08",
          "etichetta": "CAPITOLO 08"
        }
      ],
      "titoloIndice": "Indice degli otto capitoli",
      "ultimaVoce": "Fonti e convenzioni"
    },
    {
      "numero": 13,
      "titolo": "Entanglement come risorsa",
      "introduzione": "Da due coppie con pesi di Schmidt 0,8 e 0,2 si ottiene almeno una coppia di Bell con probabilità 0,32, 0,64 o 0,72, secondo la misura scelta. Il confronto fra i tre protocolli distingue la probabilità di successo su un blocco dal rendimento su molte copie e permette di valutare il costo della conversione inversa.",
      "pdf": "Slide/Modulo_13/Modulo_13.pdf",
      "inglese": {
        "titolo": "Entanglement as a resource",
        "pdf": "Slide/Modulo_13/Modulo_13_en.pdf",
        "parti": [
          "Units of entanglement",
          "Protocols",
          "Local operations",
          "Concentration",
          "Yield",
          "Dilution",
          "Reversibility",
          "Conversions"
        ],
        "lezioni": {
          "M13.01": {
            "titolo": "A shared Bell pair",
            "verifica": [
              "Alice prepares a Bell pair and keeps both qubits. How many ebits does she share with Bob?",
              "Zero. Both qubits are on the same side. After sending one through an ideal channel to Bob, Alice shares one ebit with him."
            ]
          },
          "M13.02": {
            "titolo": "The basis that reveals coherence",
            "verifica": [
              "In 1,000 X-basis measurements, how many mismatches do we expect for Φ⁺ and for an equal mixture of 00 and 11?",
              "For Φ⁺ the mismatch amplitudes cancel. The mixture gives each mismatch probability 1/4. The expected counts are zero and 1,000 × 1/2 = 500 respectively."
            ]
          },
          "M13.03": {
            "titolo": "Schmidt weights and entropy",
            "verifica": [
              "Does a phase change the entanglement of a pair with weights 0.8 and 0.2? How much do two independent copies contain?",
              "A phase on one Schmidt term can be removed locally. The entropy contributions remain 0.25754 and 0.46439. Two copies give 2 × 0.721928 ≈ 1.44386 ebits."
            ]
          },
          "M13.04": {
            "titolo": "The 11 branch of teleportation",
            "verifica": [
              "Bob obtains the unnormalized vector (−0.4, 0.3). What is the branch probability and how does he correct the state?",
              "The squared norm is 0.16 + 0.09 = 0.25. Dividing by 0.5 gives (−0.8, 0.6). X swaps the entries and Z reverses the second sign, restoring (0.6, 0.8)."
            ]
          },
          "M13.05": {
            "titolo": "Two directions of communication",
            "verifica": [
              "Given three ebits, what else is needed to teleport three qubits? To send six bits by superdense coding?",
              "Three teleportations require 3 × 2 = 6 classical bits. Superdense coding of six bits requires three one-qubit transmissions. Both protocols consume all three pairs."
            ]
          },
          "M13.06": {
            "titolo": "Coherent labels and signs",
            "verifica": [
              "Why change the order of X and Z for a superposition of messages 00 and 11?",
              "Since XZ = −ZX, a sign affecting only branch 11 becomes relative to 00 and changes interference. With ZX the decoder preserves both original signs."
            ]
          },
          "M13.07": {
            "titolo": "A filter on Alice’s qubit",
            "verifica": [
              "Apply the diagonal filter (1/2, 1) to a pair with weights 0.8 and 0.2. How often does it succeed?",
              "The first weight is multiplied by 1/4 and becomes 0.2. The second remains 0.2. Their sum 0.4 is the success probability. After normalization both equal 1/2."
            ]
          },
          "M13.08": {
            "titolo": "Majorization and exact conversions",
            "verifica": [
              "Can you deterministically convert a Bell pair into a pure pair with weights 0.8 and 0.2 by local operations and classical communication? What about the reverse?",
              "In the forward direction the first partial sums satisfy 0.5 ≤ 0.8 and the totals agree. The reverse requires 0.8 ≤ 0.5. Only the forward conversion is deterministic."
            ]
          },
          "M13.09": {
            "titolo": "The success bound for two copies",
            "verifica": [
              "With two copies of weights 0.8 and 0.2, how far do independent filters fall short of the optimal probability of obtaining at least one ebit?",
              "Both filters fail with probability 0.6² = 0.36, so success is 0.64. The block’s tail weight is 1 − 0.64 = 0.36. Dividing by 0.5 gives 0.72, an advantage of 8 percentage points."
            ]
          },
          "M13.10": {
            "titolo": "Counting ones without locating them",
            "verifica": [
              "Why does learning whether the word is 01 or 10 destroy the logical pair?",
              "Each word weighs 0.16. Learning only that there is one 1 preserves the superposition with weights 0.16/0.32 = 1/2. Learning its position selects a single product term."
            ]
          },
          "M13.11": {
            "titolo": "The four-branch measurement",
            "verifica": [
              "How much of the weight of 00 must remain in the failure branch of the optimal measurement?",
              "The three successful branches use 0.16 + 0.16 + 0.04 = 0.36 of the initial 0.64, leaving 0.28. The filter coefficient is √(0.28/0.64) = √7/4."
            ]
          },
          "M13.12": {
            "titolo": "From a qutrit to a Bell pair",
            "verifica": [
              "With three copies and p = 0.2, how likely is the type protocol to produce at least one ebit?",
              "The classes with one and two ones each have three words. Each allows one ebit with certainty. Their masses sum to 0.384 + 0.096 = 0.48."
            ]
          },
          "M13.13": {
            "titolo": "The yield of four pairs",
            "verifica": [
              "For n = 4 and p = 0.2, find the average whole-pair yield per input after measuring the type.",
              "The three central types have dimensions 4, 6 and 4 and yield two ebits each. Their total probability is 1 − 0.4096 − 0.0016 = 0.5888. This gives 2 × 0.5888 / 4 = 0.2944 ebits per input."
            ]
          },
          "M13.14": {
            "titolo": "Losses due to counting and integer constraints",
            "verifica": [
              "Four copies initially have 2.88771 ebits. After counting, 1.26745 remain on average. What does rounding cost?",
              "Counting costs 2.88771 − 1.26745 = 1.62026 ebits. Whole pairs yield 1.1776 ebits on average. Rounding costs a further 1.26745 − 1.1776 = 0.08985 ebits."
            ]
          },
          "M13.15": {
            "titolo": "The success threshold for ten copies",
            "verifica": [
              "Why does success drop sharply when requesting six rather than five ebits from ten copies with p = 0.2?",
              "The required dimension rises from 32 to 64. Types 2 and 8 have dimension 45 and are excluded. Subtracting 0.301989888 and 0.000073728 from 0.6241861632 gives about 0.32212."
            ]
          },
          "M13.16": {
            "titolo": "Rank and exact preparation",
            "verifica": [
              "Why are three ebits insufficient to prepare four pairs with p = 0.2 exactly by local operations?",
              "The initial Schmidt rank is 2³ = 8. Four copies with both weights positive have rank 2⁴ = 16. No branch of local operations can raise the rank from 8 to 16."
            ]
          },
          "M13.17": {
            "titolo": "Retained probability and fidelity",
            "verifica": [
              "With retained mass 0.8, why is fidelity 0.8 here but 0.64 in the code of Module 12?",
              "Here we prepare the normalized truncated vector directly. Its overlap amplitude is √0.8 and its square is 0.8. The code with a reference entered the retained branch with probability 0.8, giving 0.8 × 0.8 = 0.64."
            ]
          },
          "M13.18": {
            "titolo": "The cost of four and twenty pairs",
            "verifica": [
              "For four pairs with p = 0.2, which eight directions do you keep with three ebits?",
              "Keep the all-zero word, the four words with one 1 and three of the six with two ones. The mass is 0.4096 + 4 × 0.1024 + 3 × 0.0256 = 0.896. Ties leave fidelity unchanged."
            ]
          },
          "M13.19": {
            "titolo": "A lower bound for concentration",
            "verifica": [
              "If 20 of 100 symbols are ones, how many whole pairs does this type yield?",
              "The base-two logarithm of C(100,20) is about 68.86075. Since 2⁶⁸ ≤ C(100,20) < 2⁶⁹, we can obtain 68 pairs with certainty in this branch."
            ]
          },
          "M13.20": {
            "titolo": "Testing against a separable state",
            "verifica": [
              "Can a separable state pass the three-ebit test with probability 0.2?",
              "Three ebits correspond to dimension 8. A product state passes with probability at most 1/8 = 0.125. Mixtures preserve this bound, so 0.2 is impossible."
            ]
          },
          "M13.21": {
            "titolo": "Asymptotic cost and its converse",
            "verifica": [
              "For p = 0.2, rate 0.6 and margin 0.08, find the exponent per copy in the dilution converse.",
              "We obtain 0.721928 − 0.6 − 0.08 = 0.041928. This is positive, so 2 raised to −0.041928 n tends to zero. The atypical mass also tends to zero."
            ]
          },
          "M13.22": {
            "titolo": "A resource estimate for 843 targets",
            "verifica": [
              "With 700 ebits and a budget of 0.83 ebits per target, why stop at 843 copies?",
              "843 × 0.83 = 699.69 requires 700 whole ebits. For 844 copies the cost is 700.52, requiring 701 ebits. Check the budget by computing the block fidelity."
            ]
          },
          "M13.23": {
            "titolo": "Reverse conversion and phase noise",
            "verifica": [
              "In superdense coding with phase-flip probability 0.1, what can Bob read for message 11?",
              "Z changes the first bit. Bob reads 11 with probability 0.9 and 01 with probability 0.1. The second bit stays one."
            ]
          },
          "M13.24": {
            "titolo": "Mutual information and erasures",
            "verifica": [
              "Four superdense transmissions have independent erasure probability 1/4. How likely is receipt of all eight bits?",
              "All four transmissions must arrive. Multiplying gives (3/4)⁴ = 81/256 ≈ 0.31641. The mean number of bits received is 4 × 2 × 0.75 = 6."
            ]
          }
        },
        "introduzione": "Given two pairs with Schmidt weights 0.8 and 0.2, the probability of obtaining at least one Bell pair is 0.32, 0.64, or 0.72 depending on the measurement. Comparing the protocols separates success on a single block from the yield over many copies and leads to the cost of the reverse conversion."
      },
      "pagine": 136,
      "edizione": "Ars Computandi Quantica",
      "lezioni": [
        {
          "id": "M13.01",
          "titolo": "Una coppia di Bell condivisa",
          "da": 1,
          "a": 5,
          "letture": [
            "w6.1"
          ],
          "approfondimenti": [
            "w19.1",
            "w7.1"
          ]
        },
        {
          "id": "M13.02",
          "titolo": "La base che rivela la coerenza",
          "da": 6,
          "a": 10,
          "letture": [
            "w11.1"
          ],
          "approfondimenti": [
            "w6.1",
            "w19.1"
          ]
        },
        {
          "id": "M13.03",
          "titolo": "Pesi di Schmidt ed entropia",
          "da": 11,
          "a": 17,
          "letture": [
            "w19.1"
          ],
          "approfondimenti": [
            "w11.1",
            "w6.1"
          ]
        },
        {
          "id": "M13.04",
          "titolo": "Il ramo undici del teletrasporto",
          "da": 18,
          "a": 23,
          "letture": [
            "w6.2"
          ],
          "approfondimenti": [
            "w6.3",
            "w7.1"
          ]
        },
        {
          "id": "M13.05",
          "titolo": "Due direzioni della comunicazione",
          "da": 24,
          "a": 29,
          "letture": [
            "w6.2"
          ],
          "approfondimenti": [
            "w7.1",
            "w8.1"
          ]
        },
        {
          "id": "M13.06",
          "titolo": "Etichette coerenti e segni",
          "da": 30,
          "a": 34,
          "letture": [
            "w7.3"
          ],
          "approfondimenti": [
            "w7.4",
            "w7.5"
          ]
        },
        {
          "id": "M13.07",
          "titolo": "Un filtro sul qubit di Alice",
          "da": 35,
          "a": 41,
          "letture": [
            "w19.1"
          ],
          "approfondimenti": [
            "w19.2",
            "w6.1"
          ]
        },
        {
          "id": "M13.08",
          "titolo": "Maggiorazione e conversioni esatte",
          "da": 42,
          "a": 46,
          "letture": [
            "w19.2"
          ],
          "approfondimenti": [
            "w19.1",
            "w19.3"
          ]
        },
        {
          "id": "M13.09",
          "titolo": "Il limite di successo su due copie",
          "da": 47,
          "a": 51,
          "letture": [
            "w19.3"
          ],
          "approfondimenti": [
            "w19.1",
            "w19.2"
          ]
        },
        {
          "id": "M13.10",
          "titolo": "Contare gli uni senza localizzarli",
          "da": 52,
          "a": 56,
          "letture": [
            "w19.4"
          ],
          "approfondimenti": [
            "w15.3",
            "w19.1"
          ]
        },
        {
          "id": "M13.11",
          "titolo": "La misura con quattro rami",
          "da": 57,
          "a": 61,
          "letture": [
            "w19.4"
          ],
          "approfondimenti": [
            "w19.2",
            "w19.3"
          ]
        },
        {
          "id": "M13.12",
          "titolo": "Da un qutrit a una coppia di Bell",
          "da": 62,
          "a": 68,
          "letture": [
            "w19.4"
          ],
          "approfondimenti": [
            "w15.3",
            "w19.1"
          ]
        },
        {
          "id": "M13.13",
          "titolo": "Il rendimento di quattro coppie",
          "da": 69,
          "a": 73,
          "letture": [
            "w19.4"
          ],
          "approfondimenti": [
            "w14.7",
            "w15.3"
          ]
        },
        {
          "id": "M13.14",
          "titolo": "Perdite dovute al conteggio e agli interi",
          "da": 74,
          "a": 78,
          "letture": [
            "w19.4"
          ],
          "approfondimenti": [
            "w14.7",
            "w19.1"
          ]
        },
        {
          "id": "M13.15",
          "titolo": "Soglia di successo su dieci copie",
          "da": 79,
          "a": 85,
          "letture": [
            "w19.4"
          ],
          "approfondimenti": [
            "w19.3",
            "w14.7"
          ]
        },
        {
          "id": "M13.16",
          "titolo": "Rango e preparazione esatta",
          "da": 86,
          "a": 90,
          "letture": [
            "w19.1"
          ],
          "approfondimenti": [
            "w19.4",
            "w6.2"
          ]
        },
        {
          "id": "M13.17",
          "titolo": "Massa conservata e fedeltà",
          "da": 91,
          "a": 95,
          "letture": [
            "w19.4"
          ],
          "approfondimenti": [
            "w18.2",
            "w9.2"
          ]
        },
        {
          "id": "M13.18",
          "titolo": "Il costo di quattro e venti coppie",
          "da": 96,
          "a": 102,
          "letture": [
            "w19.4"
          ],
          "approfondimenti": [
            "w18.2",
            "w6.2"
          ]
        },
        {
          "id": "M13.19",
          "titolo": "Il limite inferiore per la concentrazione",
          "da": 103,
          "a": 108,
          "letture": [
            "w19.4"
          ],
          "approfondimenti": [
            "w14.7",
            "w15.3"
          ]
        },
        {
          "id": "M13.20",
          "titolo": "Il test con uno stato separabile",
          "da": 109,
          "a": 114,
          "letture": [
            "w19.2"
          ],
          "approfondimenti": [
            "w11.8",
            "w19.4"
          ]
        },
        {
          "id": "M13.21",
          "titolo": "Il costo limite e il suo converso",
          "da": 115,
          "a": 119,
          "letture": [
            "w19.4"
          ],
          "approfondimenti": [
            "w15.3",
            "w19.3"
          ]
        },
        {
          "id": "M13.22",
          "titolo": "Un preventivo per 843 bersagli",
          "da": 120,
          "a": 124,
          "letture": [
            "w19.4"
          ],
          "approfondimenti": [
            "w19.1",
            "w19.3"
          ]
        },
        {
          "id": "M13.23",
          "titolo": "Conversione inversa e rumore di fase",
          "da": 125,
          "a": 128,
          "letture": [
            "w22.3"
          ],
          "approfondimenti": [
            "w19.4",
            "w6.2"
          ]
        },
        {
          "id": "M13.24",
          "titolo": "Informazione mutua e cancellazioni",
          "da": 129,
          "a": 136,
          "letture": [
            "w22.3"
          ],
          "approfondimenti": [
            "w6.2",
            "w8.1"
          ]
        }
      ],
      "titoli": [
        "Entanglement come risorsa",
        "La coppia di Bell logica del Modulo 12",
        "Indice del modulo",
        "L’ebit come unità di entanglement",
        "Distribuzione di una coppia di Bell",
        "La miscela classica e la coppia di Bell in base Z",
        "Le correlazioni in base X",
        "Lo stato ridotto di Alice",
        "I coefficienti di Schmidt",
        "I pesi di Schmidt della coppia iniziale",
        "L’entropia binaria dei pesi di Schmidt",
        "La forma di Schmidt dopo un cambio di base",
        "Gli spettri delle due matrici ridotte",
        "L’additività dell’entropia per due copie indipendenti",
        "Coppie di rango due con entropie diverse",
        "Esercizio 1. Una fase relativa immaginaria",
        "Soluzione 1. La correzione locale della fase",
        "I tre qubit del teletrasporto",
        "Le ampiezze prima e dopo la CNOT di Alice",
        "Gli stati di Bob per i quattro esiti di Alice",
        "La correzione di Bob per l’esito 11",
        "La matrice ridotta di Bob prima del messaggio",
        "Il teletrasporto in presenza di un riferimento",
        "Risorse per il teletrasporto di tre qubit",
        "La codifica superdensa di due bit",
        "La decodifica del messaggio 10",
        "L’ordine delle porte X e Z sul messaggio 11",
        "Teletrasporto e codifica superdensa con tre ebit",
        "Il bilancio di bit, qubit ed ebit",
        "Il canale di bit coerente",
        "La fase relativa nella codifica superdensa coerente",
        "Il teletrasporto coerente e le due coppie finali",
        "Esercizio 2. Due qubit e quattro bit classici",
        "Soluzione 2. I canali necessari per i due messaggi",
        "Operazioni locali e comunicazione classica",
        "Conversione certa, successo annunciato e fedeltà",
        "Il filtro a due esiti sul qubit di Alice",
        "La coppia di Bell nel ramo di successo",
        "Lo stato prodotto nel ramo di insuccesso",
        "La ridotta di Bob dopo il filtro di Alice",
        "Il filtro in funzione del peso di Schmidt minore",
        "Il criterio di maggiorazione di Nielsen",
        "Le due direzioni della conversione secondo Nielsen",
        "La misura di Alice sulla coppia di Bell",
        "Lo scambio dei pesi con due porte X",
        "Spettri non confrontabili per maggiorazione",
        "La probabilità massima secondo Vidal",
        "Conversione probabilistica fra coppie non massimali",
        "Il limite di Vidal per due copie",
        "Esercizio 3. Due filtri indipendenti",
        "Soluzione 3. Probabilità di successo e numero medio di ebit",
        "Le quattro ampiezze di due copie indipendenti",
        "La misura del numero di uni",
        "Le probabilità dei tre conteggi",
        "Dalla coppia logica alla coppia di Bell sui primi qubit",
        "La perdita di coerenza nella misura delle posizioni",
        "La ripartizione dell’ampiezza maggiore fra tre rami",
        "I quattro operatori della misura congiunta",
        "La misura che raggiunge il limite di Vidal",
        "Conteggio, filtri indipendenti e misura congiunta",
        "La misura del tipo per pesi di Schmidt ignoti",
        "I quattro esiti del conteggio su tre copie",
        "La coppia di qutrit nel ramo con un solo uno",
        "Una coppia di Bell da due qutrit in ogni ramo",
        "La misura a finestre cicliche in dimensione arbitraria",
        "Quattro livelli consecutivi su un ciclo di sei",
        "Esercizio 4. Due coppie di Bell da quattro livelli",
        "Soluzione 4. Il prodotto di due coppie di Bell",
        "La distribuzione binomiale dei tipi su n copie",
        "Numero di coppie di Bell estraibili da un ramo",
        "Le cinque classi di tipo su quattro copie",
        "Il numero medio di ebit per blocco e per copia",
        "L’entanglement residuo dopo la misura del tipo",
        "Il contributo del tipo all’entropia della sequenza",
        "Le perdite dovute alla misura e all’arrotondamento",
        "Il limite del rendimento medio per copia",
        "Il confronto fra misura del tipo e filtri indipendenti",
        "Concentrazione con un numero prefissato di coppie",
        "Cinque ebit da dieci copie",
        "Le due classi escluse dalla richiesta di sei ebit",
        "La soglia di successo su cento copie",
        "Il limite all’estrazione deterministica di ebit",
        "Tasso deterministico e rendimento medio",
        "Esercizio 5. La misura del tipo su cinque copie",
        "Soluzione 5. Le probabilità di ottenere zero, due o tre ebit",
        "Diluizione dell’entanglement",
        "Il rango disponibile e il rango del bersaglio",
        "Il costo esatto di n copie con due pesi positivi",
        "La scelta delle direzioni di Schmidt da conservare",
        "Preparazione locale e teletrasporto del secondo registro",
        "La fedeltà dello stato troncato e normalizzato",
        "Fedeltà nella compressione e nella diluizione",
        "Il limite alla fedeltà in ciascun ramo puro",
        "Fedeltà ottima per un numero fissato di ebit",
        "Due copie approssimate con un ebit",
        "Le otto direzioni disponibili con tre ebit",
        "Le ampiezze normalizzate delle otto parole",
        "La classe parzialmente inclusa su venti copie",
        "Il costo di cento copie con fedeltà almeno 0,99",
        "La comunicazione classica nella diluizione",
        "Esercizio 6. Dieci copie con fedeltà almeno 0,95",
        "Soluzione 6. Il passaggio da otto a nove ebit",
        "Tassi asintotici di concentrazione e diluizione",
        "Il massimo della distribuzione binomiale ausiliaria",
        "La dimensione delle classi e il tasso di concentrazione",
        "La classe con venti uni su cento copie",
        "Una stima per 6 000 ebit da 10 000 copie",
        "La fedeltà con un numero fisso di qubit in uscita",
        "Lo stato separabile di confronto",
        "L’entropia relativa dei due ingressi",
        "Il test di proiezione su uno stato separabile",
        "La monotonia dell’entropia relativa nel test binario",
        "Il limite superiore al tasso di concentrazione",
        "Il vincolo di fedeltà per 75 ebit da cento copie",
        "La diluizione a un tasso superiore all’entropia",
        "La fedeltà della diluizione sotto la soglia entropica",
        "Reversibilità asintotica per stati puri bipartiti",
        "Esercizio 7. Concentrazione con fedeltà almeno 0,99",
        "Soluzione 7. Il limite superiore e la resa del protocollo",
        "La conversione fra le due coppie dell’esercizio 1",
        "Il tasso di conversione tra stati puri",
        "Il rapporto fra le entropie delle due coppie",
        "Il costo previsto per 843 copie",
        "La fedeltà della conversione da mille a 843 copie",
        "Il tasso di conversione inversa",
        "Probabilità su una copia e tasso asintotico",
        "Codifica superdensa con una coppia rumorosa",
        "L’errore di fase sul primo bit del messaggio",
        "Informazione mutua nella codifica superdensa rumorosa",
        "Codifica superdensa con cancellazione segnalata",
        "Bit ricevuti e probabilità di una perdita su quattro invii",
        "Esercizio 8. Tre invii con cancellazioni",
        "Soluzione 8. La probabilità di leggere almeno quattro bit",
        "Percorsi di lettura e introduzione al Modulo 14",
        "Esercizi e soluzioni",
        "Fonti e convenzioni"
      ],
      "capitoli": [
        {
          "inizio": 2,
          "titolo": "La coppia di Bell logica del Modulo 12",
          "codice": "01"
        },
        {
          "inizio": 18,
          "titolo": "I tre qubit del teletrasporto",
          "codice": "02"
        },
        {
          "inizio": 35,
          "titolo": "Operazioni locali e comunicazione classica",
          "codice": "03"
        },
        {
          "inizio": 52,
          "titolo": "Le quattro ampiezze di due copie indipendenti",
          "codice": "04"
        },
        {
          "inizio": 69,
          "titolo": "La distribuzione binomiale dei tipi su n copie",
          "codice": "05"
        },
        {
          "inizio": 86,
          "titolo": "Diluizione dell’entanglement",
          "codice": "06"
        },
        {
          "inizio": 103,
          "titolo": "Tassi asintotici di concentrazione e diluizione",
          "codice": "07"
        },
        {
          "inizio": 120,
          "titolo": "La conversione fra le due coppie dell’esercizio 1",
          "codice": "08"
        }
      ],
      "parti": [
        {
          "inizio": 1,
          "titolo": "Unità di entanglement",
          "codice": "01",
          "etichetta": "CAPITOLO 01"
        },
        {
          "inizio": 18,
          "titolo": "Protocolli",
          "codice": "02",
          "etichetta": "CAPITOLO 02"
        },
        {
          "inizio": 35,
          "titolo": "Operazioni locali",
          "codice": "03",
          "etichetta": "CAPITOLO 03"
        },
        {
          "inizio": 52,
          "titolo": "Concentrazione",
          "codice": "04",
          "etichetta": "CAPITOLO 04"
        },
        {
          "inizio": 69,
          "titolo": "Rendimento",
          "codice": "05",
          "etichetta": "CAPITOLO 05"
        },
        {
          "inizio": 86,
          "titolo": "Diluizione",
          "codice": "06",
          "etichetta": "CAPITOLO 06"
        },
        {
          "inizio": 103,
          "titolo": "Reversibilità",
          "codice": "07",
          "etichetta": "CAPITOLO 07"
        },
        {
          "inizio": 120,
          "titolo": "Conversioni",
          "codice": "08",
          "etichetta": "CAPITOLO 08"
        }
      ],
      "titoloIndice": "Indice degli otto capitoli",
      "ultimaVoce": "Fonti e convenzioni"
    },
    {
      "numero": 14,
      "titolo": "Messaggi classici su canali quantistici",
      "introduzione": "Con le due lettere equiprobabili del Modulo 09, la misura ottima per la decisione binaria riconosce in media nove lettere su dieci. L’informazione mutua vale circa 0,531 bit per lettera. La lettura congiunta di tre segnali e i codici lunghi consentono di confrontare i tassi di trasmissione, anche quando il canale cancella parte dei segnali.",
      "pdf": "Slide/Modulo_14/Modulo_14.pdf",
      "inglese": {
        "titolo": "Classical messages over quantum channels",
        "pdf": "Slide/Modulo_14/Modulo_14_en.pdf",
        "parti": [
          "Individual readout",
          "The Holevo quantity",
          "Block codes",
          "Packing",
          "The HSW theorem",
          "Classical capacity",
          "Shared entanglement",
          "Case studies"
        ],
        "lezioni": {
          "M14.01": {
            "titolo": "Two signals and a receiver",
            "verifica": [
              "Alice sends the second letter. How often does Bob read zero in the Z basis?",
              "The zero amplitude is 0.6, giving probability 0.6² = 0.36. We expect 180 zeros in 500 transmissions of this letter."
            ]
          },
          "M14.02": {
            "titolo": "From the table to information",
            "verifica": [
              "With uniform inputs, how likely is the second letter given Bob’s zero in Z?",
              "Of 680 expected zeros, 180 come from b. Dividing 180 by 680 gives 9/34 ≈ 0.26471."
            ]
          },
          "M14.03": {
            "titolo": "Success probability and bits per use",
            "verifica": [
              "Does symmetric binary readout with error 0.1 convey 0.9 bits per use for a uniform input?",
              "The expected 900 correct answers per 1,000 signals give success probability 0.9. For mutual information subtract the error entropy from one bit to obtain 1 − h₂(0.1) ≈ 0.53100 bits per use."
            ]
          },
          "M14.04": {
            "titolo": "Spectrum of the average state",
            "verifica": [
              "The average qubit state has trace one and determinant 0.16. Find the eigenvalues.",
              "The discriminant is 1 − 4 × 0.16 = 0.36 and its square root is 0.6. Adding and subtracting 0.6 from one and halving gives 0.8 and 0.2."
            ]
          },
          "M14.05": {
            "titolo": "The Holevo bound",
            "verifica": [
              "Two equally likely pure letters give an average state with spectrum 0.8 and 0.2. Find χ.",
              "Both conditional entropies vanish. The entropy of the average is 0.25754 + 0.46439 ≈ 0.72193 bits, which also equals χ."
            ]
          },
          "M14.06": {
            "titolo": "Probability, geometry and noise",
            "verifica": [
              "For c = 0.8 and two equally likely pure letters, find the gap between χ and the Helstrom readout information.",
              "The average spectrum is 0.9 and 0.1 and the error is 0.2. Subtract 1 − h₂(0.2) from h₂(0.1) to obtain about 0.19092 bits."
            ]
          },
          "M14.07": {
            "titolo": "Repetition and cost per use",
            "verifica": [
              "For three copies, what is the majority error with independent readouts of error 0.1?",
              "Two errors have probability 3 × 0.1² × 0.9 = 0.027. Three errors add 0.001, bringing the total to 0.028."
            ]
          },
          "M14.08": {
            "titolo": "The parity code and its Gram matrix",
            "verifica": [
              "Why is each off-diagonal entry of G equal to 0.36 for the letters of Module 09?",
              "Distinct words differ in two positions. The three factors give inner product 1 × 0.6 × 0.6 = 0.36. The diagonal is one."
            ]
          },
          "M14.09": {
            "titolo": "A three-qubit measurement",
            "verifica": [
              "Parity readout at c = 0.8 gives 0.85572 bits per block. Does it beat individual readout at 0.27807 bits per use?",
              "Divide by three to obtain 0.28524 bits per use. The advantage is about 0.00717 bits per use."
            ]
          },
          "M14.10": {
            "titolo": "Tests with a shared direction",
            "verifica": [
              "Two diagonal tests both accept the central direction with certainty. How is the weight shared after normalization?",
              "Their sum is two on this axis. Multiplication on both sides by 1/√2 leaves each test with weight 1/2."
            ]
          },
          "M14.11": {
            "titolo": "The contribution of competing messages",
            "verifica": [
              "With d = 4 and D = 4096, what do seven competitors contribute to the average packing bound?",
              "Each contributes at most 4/4096 = 1/1024 before the factor of four. The total term is at most 4 × 7/1024 = 0.02734375."
            ]
          },
          "M14.12": {
            "titolo": "From the average to the worst message",
            "verifica": [
              "Across 256 messages the mean error is 0.03. How many can we keep with error at most 0.06?",
              "At least 128. If more than half exceeded 0.06, the mean would exceed 0.03. Halving the list costs one bit per block."
            ]
          },
          "M14.13": {
            "titolo": "The two typical subspaces",
            "verifica": [
              "If each test has mean loss at most 0.0001, how much mass remains when both individual losses must be at most 0.01?",
              "By Markov’s inequality each test excludes at most 0.0001/0.01 = 0.01. Adding the excluded fractions leaves at least 1 − 0.02 = 0.98."
            ]
          },
          "M14.14": {
            "titolo": "A code for a thousand channel uses",
            "verifica": [
              "Why are counts from 150 to 250 accepted in a thousand uses with margin 0.1?",
              "The information deviation is twice the frequency deviation from 0.2. Halving 0.1 gives the interval 0.15 to 0.25. Multiply by a thousand."
            ]
          },
          "M14.15": {
            "titolo": "Fano’s inequality and the converse",
            "verifica": [
              "How much mutual information is required to send 256 uniform messages with mean error 0.05?",
              "At least 0.95 × 8 − h₂(0.05) ≈ 7.31360 bits. The initial eight bits come from the base-two logarithm of 256."
            ]
          },
          "M14.16": {
            "titolo": "Optimization over multiple uses",
            "verifica": [
              "Two joint uses give χ = 1.4 bits. What rate per use can repeated blocks approach?",
              "Apply HSW to the two-use letters. Dividing 1.4 by two gives 0.7 bits per use. Optimizing over all block sizes could yield more."
            ]
          },
          "M14.17": {
            "titolo": "Three noise models",
            "verifica": [
              "For phase-flip probability 1/4 and equally likely letters, what advantage does Z have over X?",
              "Z transmits one bit. X gives 1 − h₂(1/4) ≈ 0.18872 bits. The difference is about 0.81128 bits per use."
            ]
          },
          "M14.18": {
            "titolo": "Recovering an erased bit",
            "verifica": [
              "With loss probability 1/4, how often does the three-transmission parity code allow certain recovery?",
              "Two arrivals suffice. Exactly two and exactly three arrivals each have probability 27/64. Their sum is 54/64 = 0.84375 for this fixed parity matrix."
            ]
          },
          "M14.19": {
            "titolo": "Capacity with shared entanglement",
            "verifica": [
              "Find I(R;B) on an ideal channel for a pure pair with weights 0.8 and 0.2.",
              "The pair stays pure and both marginals have entropy h₂(0.2). Their sum is 2 × 0.721928 ≈ 1.44386 bits."
            ]
          },
          "M14.20": {
            "titolo": "Two capacities of the erasure channel",
            "verifica": [
              "With 60% loss, what are the limiting rates with and without entanglement assistance?",
              "The arrival probability is 1 − 0.6 = 0.4. Unassisted capacity is 0.4 bits per use. Unlimited shared pairs double this to 0.8 bits per use."
            ]
          },
          "M14.21": {
            "titolo": "Proving the assisted rate",
            "verifica": [
              "With two Schmidt weights and a hundred copies, how much does the type term cost per use?",
              "There are 101 possible counts. Entropy is at most log₂ 101 ≈ 6.65821 bits. Dividing by a hundred bounds the loss by about 0.06658 bits per use."
            ]
          },
          "M14.22": {
            "titolo": "Rank of the received rows",
            "verifica": [
              "For a uniform random binary matrix with three received rows and two columns, how likely is rank two?",
              "The first column must avoid zero, with probability 7/8. The second must avoid two vectors, with probability 6/8. The product is 42/64 = 0.65625."
            ]
          },
          "M14.23": {
            "titolo": "Sending 120 bits with a hundred pairs",
            "verifica": [
              "Why do two sixty-bit streams avoid squaring the recovery probability?",
              "Both bits of each qubit use the same matrix row. The streams receive identical rows, so one rank test suffices. Its average success probability is about 0.99746."
            ]
          },
          "M14.24": {
            "titolo": "Pauli noise and finite resources",
            "verifica": [
              "Each X, Y and Z error has probability 0.05. Why do the message and first-bit error rates differ?",
              "All three Pauli errors change the message, totaling 0.15. Only Z and Y change the first bit, totaling 0.10."
            ]
          }
        },
        "introduzione": "For the two equally likely letters in Module 09, the optimal binary decision measurement identifies nine letters out of ten on average. The mutual information is about 0.531 bits per letter. A joint measurement on three signals and codes for long blocks let us compare communication rates, including rates on an erasure channel."
      },
      "pagine": 154,
      "edizione": "Ars Computandi Quantica",
      "lezioni": [
        {
          "id": "M14.01",
          "titolo": "Due segnali e un ricevitore",
          "da": 1,
          "a": 5,
          "letture": [
            "w20.1"
          ],
          "approfondimenti": [
            "w9.1",
            "w13.1"
          ]
        },
        {
          "id": "M14.02",
          "titolo": "Dalla tabella alle informazioni",
          "da": 6,
          "a": 12,
          "letture": [
            "w13.1"
          ],
          "approfondimenti": [
            "w20.1",
            "w9.1"
          ]
        },
        {
          "id": "M14.03",
          "titolo": "Successo e bit per uso",
          "da": 13,
          "a": 19,
          "letture": [
            "w20.1"
          ],
          "approfondimenti": [
            "w13.1",
            "w9.1"
          ]
        },
        {
          "id": "M14.04",
          "titolo": "Lo spettro della media",
          "da": 20,
          "a": 24,
          "letture": [
            "w13.3"
          ],
          "approfondimenti": [
            "w11.1",
            "w20.1"
          ]
        },
        {
          "id": "M14.05",
          "titolo": "Il limite di Holevo",
          "da": 25,
          "a": 31,
          "letture": [
            "w13.3"
          ],
          "approfondimenti": [
            "w11.8",
            "w11.9"
          ]
        },
        {
          "id": "M14.06",
          "titolo": "Probabilità, geometria e rumore",
          "da": 32,
          "a": 38,
          "letture": [
            "w13.3"
          ],
          "approfondimenti": [
            "w20.1",
            "w9.1"
          ]
        },
        {
          "id": "M14.07",
          "titolo": "Ripetizione e costo per uso",
          "da": 39,
          "a": 44,
          "letture": [
            "w20.2"
          ],
          "approfondimenti": [
            "w20.1",
            "w9.1"
          ]
        },
        {
          "id": "M14.08",
          "titolo": "Il codice di parità e la matrice di Gram",
          "da": 45,
          "a": 50,
          "letture": [
            "w16.4"
          ],
          "approfondimenti": [
            "w20.2",
            "w13.3"
          ]
        },
        {
          "id": "M14.09",
          "titolo": "Una misura su tre qubit",
          "da": 51,
          "a": 57,
          "letture": [
            "w16.4"
          ],
          "approfondimenti": [
            "w20.1",
            "w20.2"
          ]
        },
        {
          "id": "M14.10",
          "titolo": "Test che condividono una direzione",
          "da": 58,
          "a": 64,
          "letture": [
            "w16.2"
          ],
          "approfondimenti": [
            "w16.1",
            "w16.4"
          ]
        },
        {
          "id": "M14.11",
          "titolo": "Il contributo dei concorrenti",
          "da": 65,
          "a": 70,
          "letture": [
            "w16.3"
          ],
          "approfondimenti": [
            "w9.4",
            "w16.4"
          ]
        },
        {
          "id": "M14.12",
          "titolo": "Dalla media al messaggio peggiore",
          "da": 71,
          "a": 76,
          "letture": [
            "w16.5"
          ],
          "approfondimenti": [
            "w16.3",
            "w16.4"
          ]
        },
        {
          "id": "M14.13",
          "titolo": "I due sottospazi tipici",
          "da": 77,
          "a": 83,
          "letture": [
            "w20.3"
          ],
          "approfondimenti": [
            "w15.1",
            "w15.2"
          ]
        },
        {
          "id": "M14.14",
          "titolo": "Un codice per mille usi",
          "da": 84,
          "a": 90,
          "letture": [
            "w20.3"
          ],
          "approfondimenti": [
            "w16.3",
            "w15.1"
          ]
        },
        {
          "id": "M14.15",
          "titolo": "Fano e il converso",
          "da": 91,
          "a": 95,
          "letture": [
            "w20.3"
          ],
          "approfondimenti": [
            "w11.9",
            "w13.3"
          ]
        },
        {
          "id": "M14.16",
          "titolo": "Ottimizzazione su più usi",
          "da": 96,
          "a": 102,
          "letture": [
            "w20.5"
          ],
          "approfondimenti": [
            "w20.3",
            "w13.3"
          ]
        },
        {
          "id": "M14.17",
          "titolo": "Tre modelli di rumore",
          "da": 103,
          "a": 108,
          "letture": [
            "w20.4"
          ],
          "approfondimenti": [
            "w13.3",
            "w20.3"
          ]
        },
        {
          "id": "M14.18",
          "titolo": "Recuperare un bit cancellato",
          "da": 109,
          "a": 114,
          "letture": [
            "w20.4"
          ],
          "approfondimenti": [
            "w20.3",
            "w21.6"
          ]
        },
        {
          "id": "M14.19",
          "titolo": "Capacità con entanglement condiviso",
          "da": 115,
          "a": 119,
          "letture": [
            "w21.3"
          ],
          "approfondimenti": [
            "w13.4",
            "w21.2"
          ]
        },
        {
          "id": "M14.20",
          "titolo": "Due capacità per la cancellazione",
          "da": 120,
          "a": 124,
          "letture": [
            "w21.6"
          ],
          "approfondimenti": [
            "w21.3",
            "w22.3"
          ]
        },
        {
          "id": "M14.21",
          "titolo": "Dimostrare il tasso assistito",
          "da": 125,
          "a": 133,
          "letture": [
            "w21.4"
          ],
          "approfondimenti": [
            "w21.5",
            "w15.3"
          ]
        },
        {
          "id": "M14.22",
          "titolo": "Il rango delle righe ricevute",
          "da": 134,
          "a": 139,
          "letture": [
            "w20.4"
          ],
          "approfondimenti": [
            "w20.2",
            "w21.6"
          ]
        },
        {
          "id": "M14.23",
          "titolo": "Inviare 120 bit con cento coppie",
          "da": 140,
          "a": 142,
          "letture": [
            "w21.6"
          ],
          "approfondimenti": [
            "w20.4",
            "w21.3"
          ]
        },
        {
          "id": "M14.24",
          "titolo": "Rumore di Pauli e risorse finite",
          "da": 143,
          "a": 154,
          "letture": [
            "w21.6"
          ],
          "approfondimenti": [
            "w22.3",
            "w24.7"
          ]
        }
      ],
      "titoli": [
        "Messaggi classici su canali quantistici",
        "Due lettere non ortogonali e un segnale per invio",
        "Indice del modulo",
        "Dalla scelta di Alice all’esito della misura di Bob",
        "Le probabilità di lettura nella base Z",
        "I conteggi attesi su mille invii nella base Z",
        "Le probabilità delle due lettere dopo un esito zero",
        "L’entropia binaria prima e dopo la misura",
        "L’informazione mutua dalle righe e dalle colonne",
        "I bit per segnale nella base Z",
        "La base di Helstrom per le due lettere",
        "Le probabilità condizionate nella base di Helstrom",
        "I mille invii nella base di Helstrom",
        "Da novecento risposte esatte a 0,531 bit",
        "Un canale classico con cancellazioni segnalate",
        "Il costo di sostituire le cancellazioni con bit casuali",
        "La stessa misura con lettere di diversa probabilità",
        "Esercizio 1. Ottocento lettere a e duecento lettere b",
        "Soluzione 1. La probabilità di b fra i 260 esiti v",
        "Lo stato medio prima della misura",
        "Le matrici densità dei due segnali puri",
        "La diagonale e le coerenze dello stato medio",
        "Gli autovalori dello stato medio",
        "La stessa distribuzione per le due lettere nella base propria",
        "Lo stato congiunto della lettera e del qubit",
        "L’entropia di uno stato classico-quantistico",
        "La quantità di Holevo",
        "Il divario fra la quantità di Holevo e la lettura di Helstrom",
        "La monotonia dell’informazione sotto misura",
        "Uguaglianza nel limite di Holevo per stati diagonali",
        "Due sorgenti con la stessa media e correlazioni diverse",
        "Il determinante della media al variare delle probabilità",
        "Lo spettro della media scambiando i pesi delle lettere",
        "Gli autovalori in funzione della sovrapposizione",
        "Misura di Helstrom e limite di Holevo al variare dell’angolo",
        "La quantità di Holevo dopo una sostituzione casuale",
        "Esercizio 2. La misura di Helstrom sui segnali disturbati",
        "Soluzione 2. Probabilità di errore e perdita di informazione",
        "Le parole di codice e la misura congiunta",
        "Il numero di bit per uso dichiarato dal codice",
        "Errore medio ed errore massimo di decodifica",
        "Tre ripetizioni e una decisione a maggioranza",
        "La misura di Helstrom sull’intero blocco",
        "L’informazione per uso nel codice a ripetizione",
        "Quattro parole con parità pari",
        "Il prodotto interno fra due parole di parità",
        "La matrice di Gram delle quattro parole",
        "I due autospazi della matrice di Gram",
        "Le quattro direzioni ortonormali del ricevitore",
        "Ampiezze di lettura dalla radice della matrice di Gram",
        "Le probabilità di lettura della parola 000",
        "La matrice delle probabilità di transizione",
        "I bit per blocco e per uso con il codice di parità",
        "Il codice di parità con sovrapposizione 0,8",
        "Lettura individuale e misura congiunta a parità di alfabeto",
        "Esercizio 3. Lettere ortogonali e lettere coincidenti",
        "Soluzione 3. I due estremi del rango della matrice di Gram",
        "Numero di messaggi e dimensione dei sottospazi",
        "Otto sottospazi ortogonali di dimensione due",
        "Due sottospazi con una direzione in comune",
        "La normalizzazione dei proiettori sovrapposti",
        "Le probabilità di successo dopo la normalizzazione",
        "L’inversa sul supporto e l’esito di insuccesso",
        "Il test della parola con due proiettori",
        "Le ipotesi del lemma di impacchettamento",
        "Il vincolo spettrale sul parametro D",
        "Le ripetizioni in un codice estratto a caso",
        "La disuguaglianza di Hayashi e Nagaoka",
        "Il disturbo dovuto alla prima proiezione",
        "Il contributo medio di una parola concorrente",
        "L’errore medio sulle liste casuali",
        "Il limite per otto e sedici messaggi",
        "L’esistenza di un codice con errore sotto la soglia",
        "Dall’errore medio all’errore massimo",
        "Esercizio 4. Numero di parole ed errore ammesso",
        "Soluzione 4. La soglia fra sedici e diciassette messaggi",
        "Il teorema HSW per un alfabeto fissato",
        "Sessantaquattro messaggi fra 1 024 parole possibili",
        "Le entropie dello stato medio e dei singoli segnali",
        "Il proiettore tipico dello stato medio",
        "Il proiettore tipico condizionato alla parola",
        "La selezione delle parole con piccola perdita di peso",
        "Il vincolo spettrale dopo la selezione delle parole",
        "La diminuzione dell’errore sotto il tasso di Holevo",
        "Il margine di tasso per l’alfabeto rumoroso",
        "Il proiettore di rango uno per le parole pure",
        "I conteggi tipici su mille segnali",
        "Le due code della distribuzione binomiale",
        "L’errore medio per 600 bit su mille usi",
        "Il limite sull’errore massimo per 599 bit",
        "La disuguaglianza di Fano per l’errore di decodifica",
        "Il limite di Holevo per l’intero blocco",
        "Il limite per uso con un alfabeto fissato",
        "Esercizio 5. Ottanta bit in cento usi",
        "Soluzione 5. Il limite di 73 bit per il blocco",
        "La quantità di Holevo ottimizzata sugli ingressi",
        "Tre alfabeti per il canale ideale di un qubit",
        "Ingressi entangled e misure collettive",
        "Le entropie di due uscite entangled",
        "La quantità di Holevo per gruppi di usi",
        "Superadditività e limite della quantità di Holevo",
        "La capacità classica senza assistenza",
        "La scelta della base nel canale di dephasing",
        "La quantità di Holevo del canale depolarizzante",
        "Due alfabeti sullo stesso canale depolarizzante",
        "Il canale di cancellazione",
        "Le entropie dei tre livelli di uscita",
        "Il limite imposto dal numero di qubit ricevuti",
        "La capacità classica del canale di cancellazione",
        "Il recupero di una lettera con il bit di parità",
        "Probabilità di ricostruzione certa con la parità",
        "Probabilità di errore con risposta obbligatoria",
        "Esercizio 6. Cancellazioni con probabilità un mezzo",
        "Soluzione 6. Recupero certo e decisione fra più candidati",
        "L’entanglement condiviso prima della trasmissione",
        "Il riferimento di Bob e l’uscita del canale",
        "La capacità classica assistita da entanglement",
        "L’informazione mutua di una coppia pura sul canale ideale",
        "Ortogonalità dei quattro segnali di Bell",
        "I due rami della cancellazione con un riferimento",
        "Le tre entropie per una coppia di Bell",
        "La capacità assistita del canale di cancellazione",
        "Quaranta arrivi su cento invii con e senza assistenza",
        "La codifica superdensa sul canale di cancellazione",
        "Il guadagno di informazione in un uso del canale",
        "Il limite assistito per un intero blocco",
        "I tipi di Schmidt per un ingresso fissato",
        "L’entropia delle uscite dopo la codifica unitaria",
        "Traslazioni e fasi in ciascun sottospazio di tipo",
        "Correlazione residua dopo la media sui messaggi",
        "La perdita per uso dovuta al tipo",
        "Esercizio 7. Una coppia con pesi di Schmidt 0,8 e 0,2",
        "Soluzione 7. Il tasso per la coppia non massimale",
        "Affidabilità della trasmissione di 60 bit in cento usi",
        "La matrice del codice di parità",
        "Due equazioni dipendenti e due messaggi compatibili",
        "Le colonne di una matrice binaria casuale",
        "La probabilità di rango pieno",
        "Il recupero medio sulle configurazioni di arrivo",
        "La probabilità di recupero a tasso costante",
        "Il recupero di 60, 75 e 80 bit su cento invii",
        "Un solo test di rango per due colonne di 60 bit",
        "Errori sui messaggi nel canale depolarizzante",
        "Le probabilità dei quattro esiti nella base di Bell",
        "L’entropia della distribuzione degli errori di Pauli",
        "Il contributo della correlazione fra gli errori",
        "Ottimalità dell’ingresso uniforme nel canale depolarizzante",
        "Quaranta coppie di Bell per cento invii",
        "Lo stato dell’ambiente nel canale di cancellazione",
        "Esercizio 8. Otto coppie di Bell per venti invii",
        "Soluzione 8. Ventotto bit su venti qubit",
        "Percorsi di lettura e introduzione al Modulo 15",
        "Esercizi e soluzioni",
        "Fonti e convenzioni"
      ],
      "capitoli": [
        {
          "inizio": 2,
          "titolo": "Due lettere non ortogonali e un segnale per invio",
          "codice": "01"
        },
        {
          "inizio": 20,
          "titolo": "Lo stato medio prima della misura",
          "codice": "02"
        },
        {
          "inizio": 39,
          "titolo": "Le parole di codice e la misura congiunta",
          "codice": "03"
        },
        {
          "inizio": 58,
          "titolo": "Numero di messaggi e dimensione dei sottospazi",
          "codice": "04"
        },
        {
          "inizio": 77,
          "titolo": "Il teorema HSW per un alfabeto fissato",
          "codice": "05"
        },
        {
          "inizio": 96,
          "titolo": "La quantità di Holevo ottimizzata sugli ingressi",
          "codice": "06"
        },
        {
          "inizio": 115,
          "titolo": "L’entanglement condiviso prima della trasmissione",
          "codice": "07"
        },
        {
          "inizio": 134,
          "titolo": "Affidabilità della trasmissione di 60 bit in cento usi",
          "codice": "08"
        }
      ],
      "parti": [
        {
          "inizio": 1,
          "titolo": "Lettura individuale",
          "codice": "01",
          "etichetta": "CAPITOLO 01"
        },
        {
          "inizio": 20,
          "titolo": "Quantità di Holevo",
          "codice": "02",
          "etichetta": "CAPITOLO 02"
        },
        {
          "inizio": 39,
          "titolo": "Codici a blocchi",
          "codice": "03",
          "etichetta": "CAPITOLO 03"
        },
        {
          "inizio": 58,
          "titolo": "Impacchettamento",
          "codice": "04",
          "etichetta": "CAPITOLO 04"
        },
        {
          "inizio": 77,
          "titolo": "Teorema HSW",
          "codice": "05",
          "etichetta": "CAPITOLO 05"
        },
        {
          "inizio": 96,
          "titolo": "Capacità classica",
          "codice": "06",
          "etichetta": "CAPITOLO 06"
        },
        {
          "inizio": 115,
          "titolo": "Entanglement condiviso",
          "codice": "07",
          "etichetta": "CAPITOLO 07"
        },
        {
          "inizio": 134,
          "titolo": "Casi di studio",
          "codice": "08",
          "etichetta": "CAPITOLO 08"
        }
      ],
      "titoloIndice": "Indice degli otto capitoli",
      "ultimaVoce": "Fonti e convenzioni"
    },
    {
      "numero": 15,
      "titolo": "Comunicazione privata e quantistica",
      "introduzione": "Con una probabilità di cancellazione pari a un quarto, su cento invii Bob riceve in media 75 segnali e l’ambiente ne riceve 25. Seguendo la parità di un messaggio e poi le correlazioni fra un qubit e il suo riferimento, possiamo confrontare le condizioni per la comunicazione privata con quelle per la trasmissione quantistica.",
      "pdf": "Slide/Modulo_15/Modulo_15.pdf",
      "inglese": {
        "titolo": "Private and quantum communication",
        "pdf": "Slide/Modulo_15/Modulo_15_en.pdf",
        "parti": [
          "Bob and the environment",
          "Private messages",
          "Covering",
          "Private capacity",
          "Quantum transmission",
          "Decoupling",
          "Quantum capacity",
          "Case studies"
        ],
        "lezioni": {
          "M15.01": {
            "titolo": "A lost qubit and the role of the environment",
            "verifica": [
              "If p = 0.25 and the amplitude of one is 0.8, how likely is the signal to reach Eve and give one in Z?",
              "The squared amplitude is 0.64. Multiplying by the loss weight gives 0.25 × 0.64 = 0.16."
            ]
          },
          "M15.02": {
            "titolo": "Two complementary outputs",
            "verifica": [
              "With p = 0.1 and uniform orthogonal letters, how much information does each party receive?",
              "Bob gets the signal in 90% of cases and Eve in 10%. They receive 0.9 and 0.1 bits per use respectively, a difference of 0.8."
            ]
          },
          "M15.03": {
            "titolo": "The limit of direct transmission",
            "verifica": [
              "Over four independent uses with p = 0.25, how often does Eve see at least one letter?",
              "The complementary event has weight 0.75⁴. Subtracting from one gives 0.68359375."
            ]
          },
          "M15.04": {
            "titolo": "Encoding the message in the parity",
            "verifica": [
              "With two uses and p = 0.25, what is Bob’s parity error?",
              "Both letters arrive with probability 9/16. In the remaining 7/16 of cases Bob is wrong half the time, giving error 7/32."
            ]
          },
          "M15.05": {
            "titolo": "Distance and distinguishability",
            "verifica": [
              "Two equally likely states have trace distance 0.12. Find optimal success.",
              "The Helstrom formula adds one to the distance and halves the result, giving 1.12/2 = 0.56."
            ]
          },
          "M15.06": {
            "titolo": "Average states and rare messages",
            "verifica": [
              "For which probability q do mixtures with the same weights in the X and Z bases coincide?",
              "At q = 1/2 both equal I/2. Otherwise the X mixture has nonzero off-diagonal entries."
            ]
          },
          "M15.07": {
            "titolo": "Sampling a row",
            "verifica": [
              "How many of the sixteen four-bit rows contain exactly two ones?",
              "Choose two of four positions. There are 4 × 3 / 2 = 6 choices, with total uniform weight 6/16."
            ]
          },
          "M15.08": {
            "titolo": "The covering bound",
            "verifica": [
              "With D = 128, d = 8 and K = 256, what is the sampling term alone?",
              "The ratio D/(Kd) is 1/16. Its square root is 1/4 and the factor of one half gives 1/8."
            ]
          },
          "M15.09": {
            "titolo": "Two constraints on a code",
            "verifica": [
              "Bob has 0.75 bits per use, Eve has 0.25 and R = 0.46. Which local randomness rates work in this construction?",
              "The rate must exceed 0.25 and stay below 0.75 − 0.46 = 0.29. For instance, 0.27 leaves a margin on both sides."
            ]
          },
          "M15.10": {
            "titolo": "Regularization and the converse",
            "verifica": [
              "An alphabet spanning five inputs offers a 1.8-bit advantage. What is the rate per use?",
              "Divide by five. The resulting 0.36 bits per use give a lower bound on private capacity."
            ]
          },
          "M15.11": {
            "titolo": "Degradability and coherent information",
            "verifica": [
              "For p = 0.2, what fraction of the available signals must be kept to reproduce Eve’s output?",
              "Bob receives fraction 0.8. The filter keeps 0.2/0.8 = 1/4, leaving weight 0.2."
            ]
          },
          "M15.12": {
            "titolo": "Additivity and private capacity",
            "verifica": [
              "With 40% erasure, how many public and private bits per use are possible in the respective tasks?",
              "C = 1 − 0.4 = 0.6 and P = 1 − 0.8 = 0.2. The second rate also accounts for the environment."
            ]
          },
          "M15.13": {
            "titolo": "Testing with a reference",
            "verifica": [
              "Does a Bell pair always pass the Bell test after measuring one half in Z and forgetting the outcome?",
              "Both 00 and 11 have squared overlap 1/2 with the target. The average remains 1/2."
            ]
          },
          "M15.14": {
            "titolo": "Fidelity and flags",
            "verifica": [
              "Bob replaces a lost qubit with I/2. For p = 0.4, what is the pair fidelity?",
              "The intact branch weighs 0.6. Replacement passes the test one time in four, giving 0.6 + 0.4/4 = 0.7."
            ]
          },
          "M15.15": {
            "titolo": "From erasure to damping",
            "verifica": [
              "For q = 0.4 and damping 0.36, find both excited-state output populations.",
              "Bob has 0.4 × 0.64 = 0.256 and Eve has 0.4 × 0.36 = 0.144. Their sum recovers 0.4."
            ]
          },
          "M15.16": {
            "titolo": "Decoupling the reference",
            "verifica": [
              "What fidelity does trace distance 0.02 from the product state guarantee?",
              "With the squared convention the fidelity is at least (1 − 0.02)² = 0.9604."
            ]
          },
          "M15.17": {
            "titolo": "Recovery with three gates",
            "verifica": [
              "If the third carrier is missing, which wire controls the first two gates?",
              "Order the wires as 4, 1, 2. Wire 4 controls both flips and wire 1 holds the result."
            ]
          },
          "M15.18": {
            "titolo": "Probability of correctable cases",
            "verifica": [
              "For p = 0.1, how likely are at least two losses out of four?",
              "Subtract zero and one loss from unity to get 1 − 0.6561 − 0.2916 = 0.0523."
            ]
          },
          "M15.19": {
            "titolo": "The quantum converse",
            "verifica": [
              "If infidelity is at most 0.0009, what trace distance is guaranteed?",
              "Take the square root of the infidelity bound. The distance is at most 0.03."
            ]
          },
          "M15.20": {
            "titolo": "The two-copy calculation",
            "verifica": [
              "With b = 8 and e = 2, find the average purity of a reduced column.",
              "Compute (b + e)/(be + 1) = 10/17 ≈ 0.58824."
            ]
          },
          "M15.21": {
            "titolo": "A guarantee for a thousand uses",
            "verifica": [
              "Why does the tail estimate start at 291 losses?",
              "The threshold is 1,000 × (0.25 + 0.04) = 290. The first excluded count is 291."
            ]
          },
          "M15.22": {
            "titolo": "Erasure and dephasing",
            "verifica": [
              "Why does a certain Z phase flip allow one qubit per use?",
              "Bob applies another Z. Since Z squared is the identity, he recovers the state exactly."
            ]
          },
          "M15.23": {
            "titolo": "Optimizing the input for damping",
            "verifica": [
              "Which second damping step reproduces Eve’s output for γ = 0.36?",
              "We need 1 − s = 0.36/0.64 = 0.5625. The second parameter is 0.4375."
            ]
          },
          "M15.24": {
            "titolo": "Allocating resources",
            "verifica": [
              "With 60 ideal uses and 20 shared pairs, how many bits can be sent by superdense coding on those 20 pairs?",
              "Twenty uses carry 40 bits and the remaining forty carry another 40. The total is 80 bits."
            ]
          }
        },
        "introduzione": "With an erasure probability of one quarter, a hundred transmissions deliver an average of 75 signals to Bob and 25 to the environment. Tracking message parity and then the correlations between a qubit and its reference lets us compare the requirements for private and quantum communication."
      },
      "pagine": 174,
      "edizione": "Ars Computandi Quantica",
      "lezioni": [
        {
          "id": "M15.01",
          "titolo": "Il qubit perduto e il ruolo dell’ambiente",
          "da": 1,
          "a": 7,
          "letture": [
            "w13.2"
          ],
          "approfondimenti": [
            "w24.7",
            "w13.6"
          ]
        },
        {
          "id": "M15.02",
          "titolo": "Due uscite complementari",
          "da": 8,
          "a": 14,
          "letture": [
            "w13.6"
          ],
          "approfondimenti": [
            "w13.3",
            "w24.7"
          ]
        },
        {
          "id": "M15.03",
          "titolo": "Il limite dell’invio diretto",
          "da": 15,
          "a": 21,
          "letture": [
            "w24.7"
          ],
          "approfondimenti": [
            "w13.6",
            "w23.1"
          ]
        },
        {
          "id": "M15.04",
          "titolo": "Il messaggio nella parità",
          "da": 22,
          "a": 29,
          "letture": [
            "w23.1"
          ],
          "approfondimenti": [
            "w17.1",
            "w24.7"
          ]
        },
        {
          "id": "M15.05",
          "titolo": "Distanza e distinguibilità",
          "da": 30,
          "a": 34,
          "letture": [
            "w9.1"
          ],
          "approfondimenti": [
            "w17.1",
            "w23.1"
          ]
        },
        {
          "id": "M15.06",
          "titolo": "Medie di stati e messaggi rari",
          "da": 35,
          "a": 42,
          "letture": [
            "w17.1"
          ],
          "approfondimenti": [
            "w9.1",
            "w13.3"
          ]
        },
        {
          "id": "M15.07",
          "titolo": "Campionare una riga",
          "da": 43,
          "a": 49,
          "letture": [
            "w17.2"
          ],
          "approfondimenti": [
            "w17.1",
            "w23.3"
          ]
        },
        {
          "id": "M15.08",
          "titolo": "Il limite di copertura",
          "da": 50,
          "a": 56,
          "letture": [
            "w17.3"
          ],
          "approfondimenti": [
            "w15.1",
            "w15.2"
          ]
        },
        {
          "id": "M15.09",
          "titolo": "Due vincoli per un codice",
          "da": 57,
          "a": 63,
          "letture": [
            "w23.3"
          ],
          "approfondimenti": [
            "w16.3",
            "w17.4"
          ]
        },
        {
          "id": "M15.10",
          "titolo": "Regolarizzazione e converso",
          "da": 64,
          "a": 70,
          "letture": [
            "w23.2"
          ],
          "approfondimenti": [
            "w23.3",
            "w23.4"
          ]
        },
        {
          "id": "M15.11",
          "titolo": "Degradabilità e informazione coerente",
          "da": 71,
          "a": 77,
          "letture": [
            "w13.6"
          ],
          "approfondimenti": [
            "w23.5",
            "w24.7"
          ]
        },
        {
          "id": "M15.12",
          "titolo": "Additività e capacità privata",
          "da": 78,
          "a": 84,
          "letture": [
            "w23.5"
          ],
          "approfondimenti": [
            "w13.5",
            "w24.7"
          ]
        },
        {
          "id": "M15.13",
          "titolo": "La prova con un riferimento",
          "da": 85,
          "a": 91,
          "letture": [
            "w24.1"
          ],
          "approfondimenti": [
            "w9.2",
            "w9.5"
          ]
        },
        {
          "id": "M15.14",
          "titolo": "Fedeltà e bandiere",
          "da": 92,
          "a": 98,
          "letture": [
            "w13.5"
          ],
          "approfondimenti": [
            "w9.2",
            "w24.1"
          ]
        },
        {
          "id": "M15.15",
          "titolo": "Dalla cancellazione allo smorzamento",
          "da": 99,
          "a": 105,
          "letture": [
            "w24.7"
          ],
          "approfondimenti": [
            "w13.5",
            "w13.6"
          ]
        },
        {
          "id": "M15.16",
          "titolo": "Disaccoppiare il riferimento",
          "da": 106,
          "a": 112,
          "letture": [
            "w9.3"
          ],
          "approfondimenti": [
            "w24.4",
            "w9.2"
          ]
        },
        {
          "id": "M15.17",
          "titolo": "Il recupero con tre porte",
          "da": 113,
          "a": 119,
          "letture": [
            "w24.6"
          ],
          "approfondimenti": [
            "w24.2",
            "w9.3"
          ]
        },
        {
          "id": "M15.18",
          "titolo": "La probabilità dei casi correggibili",
          "da": 120,
          "a": 126,
          "letture": [
            "w24.6"
          ],
          "approfondimenti": [
            "w24.7",
            "w9.2"
          ]
        },
        {
          "id": "M15.19",
          "titolo": "Il converso quantistico",
          "da": 127,
          "a": 133,
          "letture": [
            "w24.3"
          ],
          "approfondimenti": [
            "w24.5",
            "w13.5"
          ]
        },
        {
          "id": "M15.20",
          "titolo": "Il calcolo con due copie",
          "da": 134,
          "a": 140,
          "letture": [
            "w24.4"
          ],
          "approfondimenti": [
            "w24.3",
            "w9.3"
          ]
        },
        {
          "id": "M15.21",
          "titolo": "Una garanzia su mille usi",
          "da": 141,
          "a": 147,
          "letture": [
            "w24.7"
          ],
          "approfondimenti": [
            "w24.4",
            "w24.5"
          ]
        },
        {
          "id": "M15.22",
          "titolo": "Cancellazione e sfasamento",
          "da": 148,
          "a": 153,
          "letture": [
            "w24.7"
          ],
          "approfondimenti": [
            "w13.6",
            "w24.8"
          ]
        },
        {
          "id": "M15.23",
          "titolo": "Ottimizzare lo smorzamento",
          "da": 154,
          "a": 159,
          "letture": [
            "w24.8"
          ],
          "approfondimenti": [
            "w24.7",
            "w13.5"
          ]
        },
        {
          "id": "M15.24",
          "titolo": "Distribuire le risorse",
          "da": 160,
          "a": 174,
          "letture": [
            "w25.1"
          ],
          "approfondimenti": [
            "w24.7",
            "w23.2",
            "w16.3",
            "w24.1",
            "w24.5"
          ]
        }
      ],
      "titoli": [
        "Comunicazione privata e quantistica",
        "I segnali ricevuti da Bob e dall’ambiente",
        "Indice del modulo",
        "Messaggi pubblici, messaggi privati e qubit",
        "Il canale di Bob e il canale complementare",
        "Il simbolo di cancellazione nella base di uscita",
        "Le ampiezze nei due rami del canale di cancellazione",
        "I termini incrociati nella traccia parziale",
        "La matrice ridotta di Bob",
        "La matrice ridotta di Eve",
        "I conteggi attesi per le due lettere su mille invii",
        "L’informazione di Bob dopo un arrivo o una cancellazione",
        "L’informazione di Eve sui segnali persi da Bob",
        "Le risposte corrette di Bob e di Eve",
        "La differenza fra le informazioni di Bob e di Eve",
        "Il vantaggio di Bob con l’80 per cento di zeri",
        "La misura di Helstrom sui segnali ricevuti",
        "Il cambio di segno alla soglia del 50 per cento di perdite",
        "Le quattro configurazioni di arrivo su due invii",
        "Esercizio 1. Le lettere che arrivano a Eve in tre invii",
        "Soluzione 1. Probabilità e numero medio di lettere ricevute",
        "Un bit codificato nella parità di due lettere",
        "La distribuzione del messaggio dopo un solo arrivo",
        "Le uscite di Bob e di Eve per la parola 10",
        "Recupero certo e probabilità di errore di Bob",
        "L’informazione di Eve sulla parità di due simboli",
        "Ripetizione e parità con due usi del canale",
        "I completamenti di una parola di quattro lettere",
        "Tasso ed errore al crescere della lunghezza della parola",
        "Affidabilità e riservatezza per ciascun messaggio",
        "La distanza di traccia fra due stati diagonali",
        "Distanza dalla media e probabilità di distinzione",
        "Il limite di Helstrom per una misura sull’intero blocco",
        "La distanza fra gli stati di Eve nel codice di parità",
        "La scelta casuale di un vettore nelle basi Z e X",
        "La cancellazione delle coerenze nella media dei proiettori",
        "Gli stati di Eve con pesi 0,6 e 0,4",
        "La probabilità di distinguere le basi con pesi disuguali",
        "Il limite uniforme per distribuzioni arbitrarie dei messaggi",
        "Un messaggio distinguibile fra cento messaggi",
        "Esercizio 2. Una parità su tre simboli",
        "Soluzione 2. Errore di Bob e successo di Eve con tre lettere",
        "Righe e colonne della tabella di codifica",
        "Le prime due lettere della tabella viste da Eve",
        "Lo stato medio di una riga e la media teorica",
        "Il numero di uni in quattro estrazioni con reinserimento",
        "La distanza media sulle sedici righe possibili",
        "Il limite sulla distanza con quattro e cento colonne",
        "La distanza media per due stati non ortogonali",
        "La varianza della media di matrici indipendenti",
        "Dimensione del supporto e limite sugli autovalori",
        "Il numero di colonne nel lemma di copertura",
        "I proiettori tipici globale e condizionato di Eve",
        "Il disturbo dovuto alle due proiezioni",
        "Il limite sulla distanza fra gli stati prima delle proiezioni",
        "Il tasso di casualità locale",
        "I due vincoli sul tasso di casualità locale",
        "Quaranta bit privati e trenta bit casuali in cento usi",
        "I vincoli di copertura e decodifica a 0,52 bit per uso",
        "Errore e distanza per una stessa tabella di codifica",
        "Il passaggio dall’errore medio alla garanzia per riga",
        "Esercizio 3. Il numero minimo di colonne certificato",
        "Soluzione 3. Quattordici bit per scegliere una colonna",
        "La capacità privata di un canale senza memoria",
        "L’informazione privata ottimizzata su un uso",
        "La regolarizzazione dell’informazione privata",
        "La superadditività e il limite per uso",
        "La disuguaglianza di Fano per un messaggio di 40 bit",
        "Il limite di Winter sull’informazione di Eve",
        "Il converso per la capacità privata",
        "La simulazione del canale complementare",
        "La frazione di segnali conservata dal filtro",
        "Antidegradabilità e simulazione dell’uscita di Bob",
        "L’informazione coerente per ingressi puri e misti",
        "Informazione privata e informazione coerente",
        "Due lettere miste con lo stesso stato medio delle lettere pure",
        "La concavità dell’informazione coerente nei canali degradabili",
        "Il contributo delle correlazioni fra due uscite",
        "L’informazione coerente per due lettere identiche",
        "L’additività per canali degradabili",
        "La capacità privata del canale di cancellazione di un qubit",
        "Capacità classica e privata al variare delle perdite",
        "Esercizio 4. Settantadue bit privati in duecento usi",
        "Soluzione 4. Da 61 a 67 bit di casualità locale",
        "La perdita di coerenza dopo una misura nella base Z",
        "Le probabilità nella base X prima e dopo la misura",
        "Il qubit di riferimento nella preparazione di Bell",
        "La coppia di Bell e la miscela con le stesse ridotte",
        "Il test di Bell dopo la perdita delle coerenze",
        "La fedeltà al quadrato come probabilità di successo",
        "La fedeltà di entanglement per un registro di qubit",
        "La sostituzione di un qubit puro dopo una cancellazione",
        "La fedeltà della coppia dopo la stessa sostituzione",
        "La distanza dalla coppia ideale nella base di Bell",
        "Correlazioni del riferimento con le due uscite",
        "La somma delle informazioni mutue con il riferimento",
        "Le correlazioni per una coppia con pesi 0,8 e 0,2",
        "L’informazione coerente prima e dopo la decodifica",
        "Il costo di scartare l’avviso di cancellazione",
        "Lo smorzamento di ampiezza senza avviso di perdita",
        "Le popolazioni eccitate di Bob e dell’ambiente",
        "L’informazione coerente con ingresso uniforme",
        "Il registro ambientale e le coerenze del segnale",
        "Esercizio 5. Due fedeltà con il 20 per cento di perdite",
        "Soluzione 5. Le correlazioni prima e dopo la sostituzione",
        "Il disaccoppiamento fra riferimento e ambiente",
        "Il recupero come isometria fra due purificazioni",
        "Distanza dallo stato prodotto e fedeltà di recupero",
        "Un qubit logico codificato in quattro qubit fisici",
        "Le ampiezze e le probabilità delle quattro parole",
        "I due rami del codice quando manca il primo qubit",
        "La traccia parziale dei quattro operatori logici",
        "L’indipendenza fra il riferimento e il qubit perduto",
        "Le prime due CNOT controllate dal qubit 2",
        "Il recupero dello stato sul qubit 3 con la terza CNOT",
        "La misura nella base Y dopo il recupero della fase",
        "L’ordine dei fili per ciascuna cancellazione singola",
        "Il recupero sul qubit 1 quando manca il qubit 3",
        "La fase logica quando si perdono i primi due qubit",
        "Il valore logico dalla parità dei qubit 1 e 3",
        "La probabilità di zero o una cancellazione su quattro invii",
        "I recuperi garantiti su diecimila blocchi",
        "Sostituzione del qubit nei rami senza garanzia",
        "La probabilità di recupero garantito su cento blocchi",
        "Esercizio 6. La fase relativa quando manca il quarto qubit",
        "Soluzione 6. La fase sul qubit 1 e la fedeltà del blocco",
        "Il teorema di Lloyd, Shor e Devetak",
        "Un limite per ogni codice isometrico",
        "Il limite di 510 qubit in mille usi del canale",
        "Le dimensioni dei sistemi dopo le cancellazioni",
        "La scelta di un sottospazio con la misura di Haar",
        "La distanza dallo stato uniforme in funzione della purezza",
        "I contributi diagonali e incrociati alla purezza media",
        "La media di due copie e il proiettore simmetrico",
        "La purezza media di una colonna dopo la traccia parziale",
        "Il contributo alla purezza delle coppie di colonne distinte",
        "Il limite sulla distanza media dal prodotto uniforme",
        "Il raddoppio del limite per ogni perdita in più",
        "La media sulle configurazioni di cancellazione",
        "La soglia di 290 perdite per 400 qubit in mille usi",
        "La coda binomiale a partire dalla perdita numero 291",
        "La fedeltà di entanglement per 400 qubit in mille usi",
        "I tassi raggiungibili sotto la soglia del canale",
        "La capacità quantistica con almeno metà dei segnali persi",
        "La capacità privata come limite alla capacità quantistica",
        "Esercizio 7. Le perdite ammissibili per 12 qubit in 40 usi",
        "Soluzione 7. La soglia di undici perdite",
        "Tre capacità del canale di cancellazione",
        "Il numero di usi per 600 bit o 600 qubit",
        "Lo sfasamento e le coerenze del qubit",
        "La simulazione dell’ambiente nel canale di sfasamento",
        "L’ingresso ottimo per il canale di sfasamento",
        "La simmetria fra probabilità di sfasamento complementari",
        "La degradabilità del canale di smorzamento",
        "Ottimizzazione sugli ingressi diagonali",
        "Il confronto fra cinque popolazioni eccitate",
        "La ricerca dello zero della derivata per bisezione",
        "Lo spostamento del massimo verso il livello fondamentale",
        "Le capacità dei tre canali di rumore",
        "La divisione del tempo fra bit pubblici e qubit",
        "Il contributo delle coppie di Bell già condivise",
        "Il costo di distribuire le coppie sulla stessa linea",
        "Tassi con e senza entanglement condiviso",
        "Esercizio 8. Invio di 300 bit e 250 qubit in mille usi",
        "Soluzione 8. Due blocchi di 450 e 550 usi",
        "La stessa distribuzione per impacchettamento e copertura",
        "Il converso per una codifica generale",
        "Una singola inversione di fase in 1 024 dimensioni",
        "Lo scarto quadratico medio fra due isometrie",
        "Una garanzia uniforme su metà delle dimensioni",
        "La distanza di traccia per tutti gli ingressi su 399 qubit",
        "Percorsi di lettura e introduzione al Modulo 16",
        "Esercizi e soluzioni",
        "Fonti e convenzioni"
      ],
      "capitoli": [
        {
          "inizio": 2,
          "titolo": "I segnali ricevuti da Bob e dall’ambiente",
          "codice": "01"
        },
        {
          "inizio": 22,
          "titolo": "Un bit codificato nella parità di due lettere",
          "codice": "02"
        },
        {
          "inizio": 43,
          "titolo": "Righe e colonne della tabella di codifica",
          "codice": "03"
        },
        {
          "inizio": 64,
          "titolo": "La capacità privata di un canale senza memoria",
          "codice": "04"
        },
        {
          "inizio": 85,
          "titolo": "La perdita di coerenza dopo una misura nella base Z",
          "codice": "05"
        },
        {
          "inizio": 106,
          "titolo": "Il disaccoppiamento fra riferimento e ambiente",
          "codice": "06"
        },
        {
          "inizio": 127,
          "titolo": "Il teorema di Lloyd, Shor e Devetak",
          "codice": "07"
        },
        {
          "inizio": 148,
          "titolo": "Tre capacità del canale di cancellazione",
          "codice": "08"
        }
      ],
      "parti": [
        {
          "inizio": 1,
          "titolo": "Bob e ambiente",
          "codice": "01",
          "etichetta": "CAPITOLO 01"
        },
        {
          "inizio": 22,
          "titolo": "Messaggi privati",
          "codice": "02",
          "etichetta": "CAPITOLO 02"
        },
        {
          "inizio": 43,
          "titolo": "Copertura",
          "codice": "03",
          "etichetta": "CAPITOLO 03"
        },
        {
          "inizio": 64,
          "titolo": "Capacità privata",
          "codice": "04",
          "etichetta": "CAPITOLO 04"
        },
        {
          "inizio": 85,
          "titolo": "Trasmissione quantistica",
          "codice": "05",
          "etichetta": "CAPITOLO 05"
        },
        {
          "inizio": 106,
          "titolo": "Disaccoppiamento",
          "codice": "06",
          "etichetta": "CAPITOLO 06"
        },
        {
          "inizio": 127,
          "titolo": "Capacità quantistica",
          "codice": "07",
          "etichetta": "CAPITOLO 07"
        },
        {
          "inizio": 148,
          "titolo": "Casi di studio",
          "codice": "08",
          "etichetta": "CAPITOLO 08"
        }
      ],
      "titoloIndice": "Indice degli otto capitoli",
      "ultimaVoce": "Fonti e convenzioni"
    },
    {
      "numero": 16,
      "titolo": "Scambi fra risorse di comunicazione",
      "introduzione": "Se Alice riserva trenta dei cento invii ideali ai qubit, le quaranta coppie di Bell permettono di trasmettere 110 bit. Per arrivare a 120 può procurarsi dieci coppie in più oppure usare il canale altre dieci volte. Il confronto fra i protocolli determina quali combinazioni di risorse sono realizzabili e come il rumore ne modifica i limiti.",
      "pdf": "Slide/Modulo_16/Modulo_16.pdf",
      "inglese": {
        "titolo": "Communication resource trade-offs",
        "pdf": "Slide/Modulo_16/Modulo_16_en.pdf",
        "parti": [
          "Bits, qubits and ebits",
          "Resource conversions",
          "The ideal channel",
          "Dynamic capacity",
          "Erasure",
          "Dephasing",
          "Assisted protocols",
          "Final project"
        ],
        "lezioni": {
          "M16.01": {
            "titolo": "An agreement for a hundred uses",
            "verifica": [
              "How many local qubits does Alice hold if she shares forty Bell pairs with Bob?",
              "One half per pair gives her 40 local qubits. Bob holds another 40."
            ]
          },
          "M16.02": {
            "titolo": "Two bits per pair",
            "verifica": [
              "After decoding, Bob obtains −|11⟩. Compute the probability of reading 11 and compare it with the result for |11⟩.",
              "The first state gives P(11) = |−1|² = 1 and the second gives P(11) = |1|² = 1. The sign multiplies the entire state and represents a global phase, as in the comparison between ZX and XZ on page 27 of Module 13."
            ]
          },
          "M16.03": {
            "titolo": "Rates and signs",
            "verifica": [
              "How do you record consumption of eight ebits over twenty uses?",
              "Net generation is negative, so E = −8/20 = −0.4 ebits per use."
            ]
          },
          "M16.04": {
            "titolo": "Composing operations",
            "verifica": [
              "What is the balance for entanglement distribution followed by superdense coding?",
              "One pair is generated and then spent. Two qubit transmissions deliver two bits, giving a balance of (2, −2, 0)."
            ]
          },
          "M16.05": {
            "titolo": "The three inequalities",
            "verifica": [
              "Which constraint rules out (2, −1, 0)?",
              "The sum C + Q + E is 1. For the unit resource conversions it must be at most zero."
            ]
          },
          "M16.06": {
            "titolo": "Intermediate resource profiles",
            "verifica": [
              "Two four-use blocks deliver (6, 0) and (4, 2). Find the rates.",
              "Divide 10 bits and 2 qubits by 8 uses. The rates are 1.25 and 0.25 respectively."
            ]
          },
          "M16.07": {
            "titolo": "The boundary for the ideal channel",
            "verifica": [
              "For s = 0.3, where do the two lines meet?",
              "The classical rate is 2s = 0.6 and the quantum rate is 1 − s = 0.7."
            ]
          },
          "M16.08": {
            "titolo": "From bounds to a protocol",
            "verifica": [
              "With 100 uses, 35 qubits to send and 15 ebits, how many bits can you send at most?",
              "Of the 65 remaining uses, fifteen employ dense coding and fifty are ordinary. They deliver 30 + 50 = 80 bits."
            ]
          },
          "M16.09": {
            "titolo": "Rounding and returned resources",
            "verifica": [
              "How many slots do 33 bits require with unlimited pairs?",
              "Sixteen dense slots carry 32 bits. One ordinary slot completes the total of 17."
            ]
          },
          "M16.10": {
            "titolo": "The state with a classical letter",
            "verifica": [
              "For b = 1 and f = 0.4, find j.",
              "Half the difference is (1 − 0.4)/2 = 0.3 bits."
            ]
          },
          "M16.11": {
            "titolo": "Simultaneous conditions",
            "verifica": [
              "With classical contribution 0.2 and j = 0.35, how large can C + Q + E be?",
              "For this ensemble the third bound is 0.2 + 0.35 = 0.55."
            ]
          },
          "M16.12": {
            "titolo": "Blocks and regularization",
            "verifica": [
              "A five-use block produces two qubits and consumes one ebit. Find Q and E.",
              "Divide by five, keeping the signs. Q = 0.4 and E = −0.2."
            ]
          },
          "M16.13": {
            "titolo": "The erasure parameter",
            "verifica": [
              "For p = 0.25 and λ = 0.4, find the classical contribution.",
              "The classical fraction is 0.6. Multiplying by 0.75 gives 0.45 bits per use."
            ]
          },
          "M16.14": {
            "titolo": "Checking a point",
            "verifica": [
              "For p = 0.25 and E = 0, what maximum Q accompanies C = 0.45?",
              "Solve 0.45 + 1.5Q = 0.75 to obtain Q = 0.30/1.5 = 0.20."
            ]
          },
          "M16.15": {
            "titolo": "The cost of assistance",
            "verifica": [
              "For λ = 0.76 and p = 0.25, how many ebits per use does the starting point consume?",
              "The product pλ is 0.19. The balance is E = −0.19."
            ]
          },
          "M16.16": {
            "titolo": "Two letters on the dephasing channel",
            "verifica": [
              "For a = 0.2, how likely is a one in the second letter?",
              "The second letter reverses the weights, giving probability 1 − 0.2 = 0.8."
            ]
          },
          "M16.17": {
            "titolo": "From the spectrum to rates",
            "verifica": [
              "With trace one and determinant 0.0324, find the smaller root.",
              "The discriminant is 1 − 4 × 0.0324 = 0.8704. The smaller root is (1 − √0.8704)/2 ≈ 0.033524."
            ]
          },
          "M16.18": {
            "titolo": "The gain from joint coding",
            "verifica": [
              "Why does the gain vanish at a = 1/2?",
              "The letters coincide. C = 0 and both strategies reach the same quantum endpoint."
            ]
          },
          "M16.19": {
            "titolo": "Assisted communication",
            "verifica": [
              "If I(A;B) = 1.4 and I(A;F) = 0.6, what is the father protocol’s rate point?",
              "Halve both values and use a negative sign for consumption. This gives C = 0, Q = 0.7 and E = −0.3."
            ]
          },
          "M16.20": {
            "titolo": "Imperfect pairs",
            "verifica": [
              "Find the mutual information of a pure pair with local entropy 0.6.",
              "The two local entropies agree and the joint entropy is zero. Their sum is 1.2 bits."
            ]
          },
          "M16.21": {
            "titolo": "Transferring a state",
            "verifica": [
              "For GHZ, how many classical bits per copy does the protocol need if it uses teleportation?",
              "It requires 0.5 qubits per copy, each costing two bits. The cost is one bit per copy."
            ]
          },
          "M16.22": {
            "titolo": "The hundred-use project",
            "verifica": [
              "At weight 0.9, what is the value of point B?",
              "B delivers 80 bits and 60 qubits. Its value is 80 + 0.9 × 60 = 134."
            ]
          },
          "M16.23": {
            "titolo": "Certifying optimality",
            "verifica": [
              "At weight 1.8, which multipliers yield the best bound?",
              "The multipliers are 0.8 and 0.2. The bound is 0.8 × 200 + 0.2 × 140 = 188, attained at B."
            ]
          },
          "M16.24": {
            "titolo": "An additional condition",
            "verifica": [
              "At weight 1.5 with at least 105 bits, what is optimal in the initial project?",
              "At most 35 qubits remain. With 40 dense, 25 ordinary and 35 quantum uses the value is 105 + 52.5 = 157.5."
            ]
          }
        },
        "introduzione": "If Alice reserves thirty of a hundred ideal channel uses for qubits, forty Bell pairs let her send 110 bits. To reach 120 bits she can obtain ten more pairs or use the channel ten more times. Comparing protocols shows which combinations of resources are feasible and how noise changes their limits."
      },
      "pagine": 128,
      "edizione": "Ars Computandi Quantica",
      "lezioni": [
        {
          "id": "M16.01",
          "titolo": "Un contratto per cento usi",
          "da": 1,
          "a": 6,
          "letture": [
            "w25.1"
          ],
          "approfondimenti": [
            "w8.1",
            "w26.1"
          ]
        },
        {
          "id": "M16.02",
          "titolo": "Due bit per una coppia",
          "da": 7,
          "a": 11,
          "letture": [
            "w26.1"
          ],
          "approfondimenti": [
            "w8.1",
            "w22.3"
          ]
        },
        {
          "id": "M16.03",
          "titolo": "Tassi e segni",
          "da": 12,
          "a": 16,
          "letture": [
            "w8.1"
          ],
          "approfondimenti": [
            "w25.1",
            "w26.1"
          ]
        },
        {
          "id": "M16.04",
          "titolo": "Comporre le operazioni",
          "da": 17,
          "a": 22,
          "letture": [
            "w8.1"
          ],
          "approfondimenti": [
            "w8.2",
            "w26.1"
          ]
        },
        {
          "id": "M16.05",
          "titolo": "Le tre disuguaglianze",
          "da": 23,
          "a": 27,
          "letture": [
            "w8.3"
          ],
          "approfondimenti": [
            "w8.1",
            "w8.2"
          ]
        },
        {
          "id": "M16.06",
          "titolo": "Profili intermedi",
          "da": 28,
          "a": 32,
          "letture": [
            "w8.2"
          ],
          "approfondimenti": [
            "w8.3",
            "w25.1"
          ]
        },
        {
          "id": "M16.07",
          "titolo": "Il confine del canale ideale",
          "da": 33,
          "a": 37,
          "letture": [
            "w25.2"
          ],
          "approfondimenti": [
            "w8.3",
            "w25.1"
          ]
        },
        {
          "id": "M16.08",
          "titolo": "Dai limiti al protocollo",
          "da": 38,
          "a": 42,
          "letture": [
            "w25.1"
          ],
          "approfondimenti": [
            "w8.2",
            "w25.2"
          ]
        },
        {
          "id": "M16.09",
          "titolo": "Arrotondamenti e restituzioni",
          "da": 43,
          "a": 48,
          "letture": [
            "w8.3"
          ],
          "approfondimenti": [
            "w25.1",
            "w25.2"
          ]
        },
        {
          "id": "M16.10",
          "titolo": "Lo stato con una lettera classica",
          "da": 49,
          "a": 53,
          "letture": [
            "w22.5"
          ],
          "approfondimenti": [
            "w25.1",
            "w25.2"
          ]
        },
        {
          "id": "M16.11",
          "titolo": "Le condizioni simultanee",
          "da": 54,
          "a": 58,
          "letture": [
            "w25.2"
          ],
          "approfondimenti": [
            "w25.3",
            "w25.4"
          ]
        },
        {
          "id": "M16.12",
          "titolo": "Blocchi e regolarizzazione",
          "da": 59,
          "a": 64,
          "letture": [
            "w25.3"
          ],
          "approfondimenti": [
            "w25.2",
            "w25.4"
          ]
        },
        {
          "id": "M16.13",
          "titolo": "Il parametro di cancellazione",
          "da": 65,
          "a": 69,
          "letture": [
            "w25.5"
          ],
          "approfondimenti": [
            "w24.7",
            "w22.5"
          ]
        },
        {
          "id": "M16.14",
          "titolo": "Verificare un punto",
          "da": 70,
          "a": 74,
          "letture": [
            "w25.5"
          ],
          "approfondimenti": [
            "w25.2",
            "w24.7"
          ]
        },
        {
          "id": "M16.15",
          "titolo": "Il costo dell’assistenza",
          "da": 75,
          "a": 80,
          "letture": [
            "w25.5"
          ],
          "approfondimenti": [
            "w22.1",
            "w25.3"
          ]
        },
        {
          "id": "M16.16",
          "titolo": "Due lettere sul canale di sfasamento",
          "da": 81,
          "a": 85,
          "letture": [
            "w24.7"
          ],
          "approfondimenti": [
            "w25.5",
            "w22.5"
          ]
        },
        {
          "id": "M16.17",
          "titolo": "Dallo spettro ai tassi",
          "da": 86,
          "a": 90,
          "letture": [
            "w25.5"
          ],
          "approfondimenti": [
            "w13.5",
            "w22.5"
          ]
        },
        {
          "id": "M16.18",
          "titolo": "Il guadagno della codifica congiunta",
          "da": 91,
          "a": 96,
          "letture": [
            "w25.5"
          ],
          "approfondimenti": [
            "w24.7",
            "w25.2"
          ]
        },
        {
          "id": "M16.19",
          "titolo": "Comunicazione assistita",
          "da": 97,
          "a": 102,
          "letture": [
            "w22.1"
          ],
          "approfondimenti": [
            "w22.2",
            "w26.3"
          ]
        },
        {
          "id": "M16.20",
          "titolo": "Coppie imperfette",
          "da": 103,
          "a": 106,
          "letture": [
            "w22.3"
          ],
          "approfondimenti": [
            "w22.4",
            "w26.2"
          ]
        },
        {
          "id": "M16.21",
          "titolo": "Trasferire uno stato",
          "da": 107,
          "a": 112,
          "letture": [
            "w22.4"
          ],
          "approfondimenti": [
            "w26.2",
            "w26.3"
          ]
        },
        {
          "id": "M16.22",
          "titolo": "Il progetto dei cento usi",
          "da": 113,
          "a": 116,
          "letture": [
            "w25.1"
          ],
          "approfondimenti": [
            "w8.3",
            "w25.2"
          ]
        },
        {
          "id": "M16.23",
          "titolo": "Certificare un ottimo",
          "da": 117,
          "a": 120,
          "letture": [
            "w25.2"
          ],
          "approfondimenti": [
            "w8.3",
            "w25.5"
          ]
        },
        {
          "id": "M16.24",
          "titolo": "Una clausola aggiuntiva",
          "da": 121,
          "a": 128,
          "letture": [
            "w25.5"
          ],
          "approfondimenti": [
            "w25.4",
            "w26.3"
          ]
        }
      ],
      "titoli": [
        "Scambi fra risorse di comunicazione",
        "Cento usi del canale per 120 bit e 30 qubit",
        "Indice del modulo",
        "Bit, qubit ed ebit",
        "Preparazione e distribuzione di una coppia di Bell",
        "Lo stato locale di Bob dopo il cambio di segno",
        "I quattro messaggi della codifica superdensa",
        "Decodifica del messaggio 11",
        "Il circuito di teletrasporto da Alice a Bob",
        "Le probabilità dei quattro esiti nel teletrasporto",
        "La correzione della fase per l’esito 11",
        "Il segno dei tassi di produzione e di consumo",
        "Quaranta coppie per la codifica superdensa",
        "Tassi per uso del canale e consumo di entanglement",
        "Esercizio 1. Trenta invii ordinari e trenta qubit",
        "Soluzione 1. Un disavanzo di dieci bit",
        "Le tre conversioni fra risorse ideali",
        "Distribuzione seguita da codifica superdensa",
        "La coppia iniziale nel ciclo di teletrasporto",
        "Quattro usi del canale per due bit netti",
        "Il numero di coppie distribuite dal saldo dei tassi",
        "Il numero di codifiche superdense e di teletrasporti",
        "Il cono delle conversioni",
        "Una distribuzione ogni due intervalli",
        "Il limite di due bit per qubit con assistenza",
        "Il vincolo su qubit ed ebit con bit gratuiti",
        "Il limite di un bit per qubit senza entanglement",
        "Sei bit senza teletrasporto",
        "Due strategie a parità di invii e di ebit",
        "Ripartizione degli invii in rapporto tre a uno",
        "Esercizio 2. Dieci bit con sette invii e tre coppie",
        "Soluzione 2. Due coppie prodotte in anticipo",
        "La regione dei tassi del canale ideale",
        "I due limiti al tasso classico con ebit limitati",
        "La frontiera con quaranta coppie",
        "L’intersezione delle due rette di frontiera",
        "Il vincolo che esclude 120 bit e 30 qubit",
        "Un protocollo per il massimo numero di bit",
        "Le 25 coppie inutilizzate dopo l’invio di 85 qubit",
        "Il limite di 110 bit con 40 coppie e 30 qubit",
        "Il minimo di ebit a parità di invii",
        "Il minimo di invii a parità di ebit",
        "Arrotondamento per 101 bit e sette qubit",
        "Il costo della restituzione di quindici coppie",
        "Produzione di cinque ebit e invio di venti qubit",
        "Il costo in bit di un qubit aggiuntivo",
        "Esercizio 3. La restituzione di sei coppie su diciotto",
        "Soluzione 3. Tre coppie o tre invii in più",
        "Dalle consegne esatte ai tassi dei canali rumorosi",
        "La lettera, il riferimento, l’uscita e l’ambiente",
        "L’informazione di Bob sulla lettera trasmessa",
        "Correlazioni del riferimento con uscita e ambiente",
        "I tassi del protocollo assistito con messaggi classici",
        "Le tre disuguaglianze dinamiche",
        "Verifica dei vincoli per mezzo bit e un quarto di qubit",
        "Dagli scarti dei vincoli ai tassi di conversione",
        "Massimi ottenuti con preparazioni diverse",
        "Incompatibilità fra i tre massimi separati",
        "La regione di capacità dinamica su blocchi di più usi",
        "Le tre disuguaglianze nel caso ideale",
        "Il primo blocco di un protocollo a saldo nullo",
        "Confronto fra tre strategie con pesi diversi per bit e qubit",
        "Esercizio 4. Conversione a consumo di ebit costante",
        "Soluzione 4. Sessanta bit aggiuntivi",
        "Le tre preparazioni del canale di cancellazione",
        "Informazione mutua fra lettera e uscita",
        "La ripartizione delle correlazioni fra Bob e l’ambiente",
        "I vincoli del canale di cancellazione",
        "L’intervallo ammissibile per il parametro di ingresso",
        "Un punto interno alla regione senza assistenza",
        "Il tasso classico al massimo tasso quantistico",
        "La frontiera senza assistenza per cancellazione di un segnale su quattro",
        "Il tempo da riservare al codice classico",
        "Il massimo tasso quantistico con 0,15 ebit per uso",
        "Il tasso quantistico con 0,25 ebit per uso",
        "Sei qubit convertiti in dodici bit su scala cento",
        "La soglia di 0,4 ebit per uso",
        "Nessuna cancellazione e una cancellazione su due",
        "Esercizio 5. Una cancellazione su cinque",
        "Soluzione 5. Il tempo riservato ai qubit",
        "La divisione del tempo sul canale di sfasamento",
        "Due lettere con le popolazioni scambiate",
        "Purificazione degli ingressi e tasso classico",
        "Gli stati dell’ambiente associati ai due ingressi",
        "Le due matrici di densità dell’ambiente",
        "Gli autovalori e l’entropia dell’ambiente",
        "I tassi della codifica congiunta",
        "Codifica congiunta e divisione del tempo a parità di bit",
        "La differenza fra i tassi su scala diecimila",
        "L’autovalore minore in funzione di ingresso e rumore",
        "La curva dei tassi a sfasamento fissato",
        "Il guadagno in millesimi di qubit per uso",
        "Confronto fra cinque distribuzioni di ingresso",
        "Sfasamento completo e canale ideale",
        "Esercizio 6. Popolazioni di un quarto e tre quarti",
        "Soluzione 6. Il guadagno su scala cinquemila",
        "Il costo in ebit di due protocolli sulla stessa linea",
        "Comunicazione classica assistita e teletrasporto",
        "La comunicazione quantistica assistita diretta",
        "Il risparmio di 1,5 ebit per uso del canale",
        "La ricostituzione delle coppie consumate",
        "Dal protocollo father alla codifica superdensa",
        "Coppie pure con entanglement non massimale",
        "Bit per coppia e bit per qubit trasmesso",
        "Una miscela di coppie di Bell",
        "L’errore sul primo bit nella misura di Bell",
        "Il trasferimento coerente con informazione laterale",
        "Il costo del trasferimento per lo stato GHZ",
        "Il riferimento e Bob nei due casi estremi",
        "Teletrasporto ed entropia condizionata nel trasferimento",
        "Esercizio 7. Trasferimento di una miscela di Bell",
        "Soluzione 7. La produzione netta di ebit",
        "Il ricavo su cento invii con quaranta coppie di Bell",
        "I vertici della regione dei contratti ammissibili",
        "I protocolli per i tre vertici della frontiera",
        "Il massimo di 140 punti per pesi inferiori a uno",
        "Il ricavo massimo per un peso di 1,5",
        "La soluzione ottima per pesi fra uno e due",
        "Il contratto di soli qubit per pesi da due in su",
        "I contratti a pari ricavo per i pesi uno e due",
        "Il costo della garanzia di cento bit",
        "Il ricavo in presenza di cancellazioni",
        "Raggiungibilità e ottimalità dei tassi proposti",
        "Esercizio 8. Un’offerta con due quantità minime",
        "Soluzione 8. Il prezzo di cinque bit garantiti",
        "Guida alla lettura e conclusione del corso",
        "Esercizi e soluzioni",
        "Fonti e convenzioni"
      ],
      "capitoli": [
        {
          "inizio": 2,
          "titolo": "Cento usi del canale per 120 bit e 30 qubit",
          "codice": "01"
        },
        {
          "inizio": 17,
          "titolo": "Le tre conversioni fra risorse ideali",
          "codice": "02"
        },
        {
          "inizio": 33,
          "titolo": "La regione dei tassi del canale ideale",
          "codice": "03"
        },
        {
          "inizio": 49,
          "titolo": "Dalle consegne esatte ai tassi dei canali rumorosi",
          "codice": "04"
        },
        {
          "inizio": 65,
          "titolo": "Le tre preparazioni del canale di cancellazione",
          "codice": "05"
        },
        {
          "inizio": 81,
          "titolo": "La divisione del tempo sul canale di sfasamento",
          "codice": "06"
        },
        {
          "inizio": 97,
          "titolo": "Il costo in ebit di due protocolli sulla stessa linea",
          "codice": "07"
        },
        {
          "inizio": 113,
          "titolo": "Il ricavo su cento invii con quaranta coppie di Bell",
          "codice": "08"
        }
      ],
      "parti": [
        {
          "inizio": 1,
          "titolo": "Bit, qubit ed ebit",
          "codice": "01",
          "etichetta": "CAPITOLO 01"
        },
        {
          "inizio": 17,
          "titolo": "Conversioni fra risorse",
          "codice": "02",
          "etichetta": "CAPITOLO 02"
        },
        {
          "inizio": 33,
          "titolo": "Il canale ideale",
          "codice": "03",
          "etichetta": "CAPITOLO 03"
        },
        {
          "inizio": 49,
          "titolo": "Capacità dinamica",
          "codice": "04",
          "etichetta": "CAPITOLO 04"
        },
        {
          "inizio": 65,
          "titolo": "Cancellazione",
          "codice": "05",
          "etichetta": "CAPITOLO 05"
        },
        {
          "inizio": 81,
          "titolo": "Sfasamento",
          "codice": "06",
          "etichetta": "CAPITOLO 06"
        },
        {
          "inizio": 97,
          "titolo": "Protocolli assistiti",
          "codice": "07",
          "etichetta": "CAPITOLO 07"
        },
        {
          "inizio": 113,
          "titolo": "Progetto finale",
          "codice": "08",
          "etichetta": "CAPITOLO 08"
        }
      ],
      "titoloIndice": "Indice degli otto capitoli",
      "ultimaVoce": "Fonti e convenzioni"
    },
    {
      "numero": 17,
      "titolo": "Apprendimento statistico e decisione",
      "introduzione": "Per ciascuna coppia di Bell, la sorgente registra il segno della seconda ampiezza. Le due letture in X, prese singolarmente, sono equiprobabili, mentre il loro prodotto restituisce il segno nascosto. Sui quattro vertici del quadrato, su campioni indipendenti e sul circuito a due qubit si può quindi valutare la stessa regola di classificazione.",
      "pdf": "Slide/Modulo_17/Modulo_17.pdf",
      "inglese": {
        "titolo": "Statistical learning and decision making",
        "pdf": "Slide/Modulo_17/Modulo_17_en.pdf",
        "parti": [
          "Measurements and labels",
          "Affine thresholds",
          "Measuring classification error",
          "Bayes decisions",
          "Logistic regression",
          "The interaction term",
          "Generalization",
          "Independent testing"
        ],
        "titoli": [
          "Statistical learning and decision making",
          "Two readings from a Bell pair",
          "Module contents",
          "The preparation record",
          "Computational basis readings",
          "Changing the measurement basis",
          "The signs that survive addition",
          "Probabilities of the four vertices",
          "The limits of a single detector",
          "A balanced sample for calculation",
          "Information available at prediction time",
          "A constant prediction",
          "Expected frequency and observed count",
          "Exercise 1. A different source",
          "Solution 1. The two outcomes in the left column",
          "A line as a decision boundary",
          "Evaluating the four scores",
          "The intercept",
          "Signed distance from the line",
          "The margin of a labeled example",
          "A boundary that recovers D",
          "The midpoint of two examples",
          "Two diagonals and a common origin",
          "The minimum error depends on the weights",
          "Selecting a rule from data",
          "Exercise 2. Distance from the threshold",
          "Solution 2. Rescaling the coefficients",
          "The confusion matrix",
          "Sample accuracy",
          "Precision and recall",
          "Specificity and averaging across classes",
          "The F1 score",
          "Fractions with zero denominators",
          "A rare class in the population",
          "Loss on a single prediction",
          "Population risk",
          "The cost of missing a preparation",
          "Exercise 3. Twenty cases to assess",
          "Solution 3. An error that costs three times as much",
          "A continuous input distribution",
          "Noise in the label record",
          "The Bayes decision",
          "Irreducible risk",
          "The error area of the linear boundary",
          "The threshold under asymmetric costs",
          "An intermediate probability",
          "Predicting a real quantity",
          "The conditional mean as a minimizer",
          "Logarithmic loss",
          "Minimizing logarithmic loss",
          "The cost of an inaccurate probability",
          "The connection with relative entropy",
          "Exercise 4. Decisions and probabilities",
          "Solution 4. A threshold of three quarters",
          "From score to probability",
          "Three values of the sigmoid",
          "Logistic loss as a function of the margin",
          "The cost of the line on the four vertices",
          "A parameter for the product of the readings",
          "The derivative of the average loss",
          "The first descent step",
          "The second step and the limiting weight",
          "A finite minimum on noisy vertices",
          "The product in the continuous square",
          "Exercise 5. A single flipped label",
          "Solution 5. The weight of three confirmations",
          "A coordinate for the interaction",
          "Absence of linear correlation",
          "The least squares affine score",
          "The transformed data matrix",
          "The normal equations",
          "Row by column products",
          "The solution and its residual",
          "Regression with a quadratic penalty",
          "Total cost with a unit penalty",
          "Feature scale and the penalty",
          "Exercise 6. Averaging instead of summing",
          "Solution 6. The factor of four",
          "The risk of a rule selected from data",
          "Two rules competing on a single example",
          "The PAC guarantee in the realizable case",
          "The probability of escaping detection",
          "A bound for finite families",
          "Eight hypotheses and fifty-one observations",
          "A sharper estimate",
          "Agnostic learning with noisy labels",
          "A uniform estimate for bounded losses",
          "Two approximations in the excess risk",
          "An agnostic guarantee for eight rules",
          "The Vapnik and Chervonenkis dimension",
          "The eight labelings of a triangle",
          "Four arbitrary points in the plane",
          "The Radon partition",
          "Coherent quantum examples",
          "The order of sample complexity",
          "Exercise 7. A tighter guarantee",
          "Solution 7. Halving the tolerance",
          "The independent test protocol",
          "Generating a reproducible sample",
          "Two regressions with different inputs",
          "Newton’s method for regression",
          "A numerical step on the first 240 rows",
          "Selection on the validation set",
          "The first test prediction",
          "Eighty decisions in the first run",
          "Observations near the axes",
          "A paired comparison across twenty runs",
          "Uncertainty in the mean difference",
          "Computing the product with two rotations",
          "Four amplitudes and a joint measurement",
          "Agreement at the four vertices",
          "The difference inside the square",
          "A single measurement outcome",
          "Precision as the number of repetitions increases",
          "A small score near an axis",
          "Exercise 8. An execution budget",
          "Solution 8. Four inputs and many measurements",
          "Reading guide",
          "Exercises and solutions",
          "References and data sources"
        ],
        "lezioni": {
          "M17.01": {
            "titolo": "The phase in the preparation record",
            "verifica": [
              "Alice and Bob both measure Z and obtain 11. Find the probability that the pair was prepared with a positive sign.",
              "Either sign gives 11 with probability 1/2. Dividing the joint probability 0.9 × 0.5 by the probability 0.5 of the observation gives 0.9."
            ]
          },
          "M17.02": {
            "titolo": "Correlations between readings",
            "verifica": [
              "Find the probability of two negative readings in the X basis.",
              "Only the positive preparation can produce two minus signs. It does so half the time, so the probability of D is 0.9 × 1/2 = 0.45."
            ]
          },
          "M17.03": {
            "titolo": "A prediction without data",
            "verifica": [
              "For 400 independent emissions, find the mean and standard deviation of the number of errors if we always predict the positive class.",
              "An error probability of 0.1 gives a mean of 40 errors. The variance is 400 × 0.1 × 0.9 = 36, so the standard deviation is 6."
            ]
          },
          "M17.04": {
            "titolo": "Scores and thresholds",
            "verifica": [
              "Assign the four vertices to classes using the rule x₁ + x₂ > 0.",
              "Only A has a positive score. B and C lie on the boundary, so they join D in the negative class."
            ]
          },
          "M17.05": {
            "titolo": "Margins and line segments",
            "verifica": [
              "Find the signed margin at D for the line that isolates A.",
              "The score is −1 − 1 − 1 = −3. Multiplication by the true label +1 leaves the margin at −3."
            ]
          },
          "M17.06": {
            "titolo": "The best affine rule",
            "verifica": [
              "Explain why a line that misclassifies only B is optimal for this source.",
              "The two diagonals meet at the origin, where perfect separation would impose incompatible conditions. Every affine rule must miss at least one vertex. B has the smallest possible weight, 0.05."
            ]
          },
          "M17.07": {
            "titolo": "Classification counts",
            "verifica": [
              "A classifier flags only A. Calculate precision and recall on the balanced table.",
              "A is a true positive and D is missed. Of the one positive prediction, one is correct. Of the two actual positives, one is found. Precision is 1/1 and recall is 1/2."
            ]
          },
          "M17.08": {
            "titolo": "Rare classes and undefined ratios",
            "verifica": [
              "Find the specificity of the always-positive classifier when ten percent of cases are negative.",
              "It identifies none of the negatives. The denominator is positive, so the ratio 0/0.1 is defined and equals zero."
            ]
          },
          "M17.09": {
            "titolo": "Risk as expected loss",
            "verifica": [
              "False positives cost three units and false negatives cost one. Evaluate the always-positive rule for this source.",
              "All its errors are false positives, with total probability 0.1. The expected cost per emission is 3 × 0.1 = 0.3."
            ]
          },
          "M17.10": {
            "titolo": "Parity on a continuous square",
            "verifica": [
              "A classifier gets the ideal sign wrong on one quarter of the square. Find its risk when labels flip independently with probability 10%.",
              "On the three quarters where the sign is right, a flip causes an error with probability 0.1. On the remaining quarter, the error probability is 0.9. The weighted average is 0.075 + 0.225 = 0.30."
            ]
          },
          "M17.11": {
            "titolo": "Asymmetric costs and the conditional mean",
            "verifica": [
              "A false positive costs two units and a false negative costs three. Find the decision threshold.",
              "Predicting positive costs 2(1 − p) on average, while predicting negative costs 3p. The first cost is smaller for p > 2/5, giving a threshold of 0.4."
            ]
          },
          "M17.12": {
            "titolo": "Logarithmic loss",
            "verifica": [
              "The true probability is p = 0.9 and we always report q = 0.5. Compute the expected loss.",
              "Either outcome costs −ln(0.5), so the average is ln 2, about 0.69315 nats."
            ]
          },
          "M17.13": {
            "titolo": "The logistic transformation",
            "verifica": [
              "Find the score that assigns probability 0.8 to the positive class.",
              "The odds are 0.8/0.2 = 4. Taking the logarithm gives a score of ln 4, about 1.38629."
            ]
          },
          "M17.14": {
            "titolo": "Two gradient steps",
            "verifica": [
              "Repeat the first update with a step size of 0.2.",
              "The derivative at zero is −0.5. The updated weight is 0 − 0.2 × (−0.5) = 0.1."
            ]
          },
          "M17.15": {
            "titolo": "Flipped labels",
            "verifica": [
              "With a 20% flip rate, find the optimal weight on the product of the signs at the vertices.",
              "The sigmoid must return 0.8 when the product is positive. The corresponding weight is ln(0.8/0.2) = ln 4."
            ]
          },
          "M17.16": {
            "titolo": "Interaction between coordinates",
            "verifica": [
              "Compute the inner product of the first coordinate column and the target.",
              "In the order A, B, C, D the contributions are 1, −1, 1, −1. They sum to zero."
            ]
          },
          "M17.17": {
            "titolo": "The normal equations",
            "verifica": [
              "Calculate the off-diagonal entry of the Gram matrix for columns 1 and z/2.",
              "Adding the four products gives 1/2 − 1/2 − 1/2 + 1/2 = 0. The columns are orthogonal."
            ]
          },
          "M17.18": {
            "titolo": "Scaling the penalty",
            "verifica": [
              "With λ = 3 and feature column z/2, find the weight and the score at D.",
              "The weight is 2/(1 + 3) = 1/2. The feature at D is 1/2, so the score is 1/4."
            ]
          },
          "M17.19": {
            "titolo": "A guarantee in the realizable case",
            "verifica": [
              "Apply the exponential bound to four rules with ε = 0.1 and δ = 0.05.",
              "The required sample size is at least ln(80)/0.1. Rounding up gives 44 examples."
            ]
          },
          "M17.20": {
            "titolo": "The agnostic guarantee",
            "verifica": [
              "Determine a uniform tolerance that guarantees excess risk of at most 0.06.",
              "The comparison uses the tolerance twice, once for each rule. Choosing 0.06/2 = 0.03 suffices."
            ]
          },
          "M17.21": {
            "titolo": "VC dimension and consistent labels",
            "verifica": [
              "Assign signs +, −, + to the points O, U, V, respectively.",
              "Setting a = 1, b = −1 and c = 1 gives the score 1 − 2x₁. Evaluating it at the three points gives 1, −1, 1."
            ]
          },
          "M17.22": {
            "titolo": "Fitting weights and validating the model",
            "verifica": [
              "Choose the penalty for the product model in the first noisy replicate.",
              "Of the validation losses 0.557967, 0.554607 and 0.639035, the second is smallest. Its penalty is 0.01."
            ]
          },
          "M17.23": {
            "titolo": "Comparing repeated trials",
            "verifica": [
              "Find the observed advantage of the product model on the first noisy test set.",
              "On 80 rows the product model gets 69 right and the affine rule gets 42 right. The gap is 27/80, or 33.75 percentage points."
            ]
          },
          "M17.24": {
            "titolo": "Two rotations and a parity measurement",
            "verifica": [
              "Find the probability of a positive product at vertex B for θ = π/4.",
              "The mean product is −1/2. Since the outcomes are ±1, the probability of a positive product is (1 − 1/2)/2 = 1/4."
            ]
          }
        }
      },
      "pagine": 120,
      "edizione": "Ars Computandi Quantica",
      "lezioni": [
        {
          "id": "M17.01",
          "titolo": "La fase nel registro",
          "da": 1,
          "a": 6,
          "letture": [
            "sb2.1"
          ],
          "approfondimenti": []
        },
        {
          "id": "M17.02",
          "titolo": "Le correlazioni delle letture",
          "da": 7,
          "a": 10,
          "letture": [
            "sb2.1"
          ],
          "approfondimenti": []
        },
        {
          "id": "M17.03",
          "titolo": "Una previsione senza dati",
          "da": 11,
          "a": 15,
          "letture": [
            "sb2.2"
          ],
          "approfondimenti": []
        },
        {
          "id": "M17.04",
          "titolo": "Punteggi e soglie",
          "da": 16,
          "a": 19,
          "letture": [
            "sb9.1"
          ],
          "approfondimenti": []
        },
        {
          "id": "M17.05",
          "titolo": "Il margine e i segmenti",
          "da": 20,
          "a": 22,
          "letture": [
            "sb9.1"
          ],
          "approfondimenti": []
        },
        {
          "id": "M17.06",
          "titolo": "Il minimo fra le regole affini",
          "da": 23,
          "a": 27,
          "letture": [
            "sb9.1"
          ],
          "approfondimenti": []
        },
        {
          "id": "M17.07",
          "titolo": "I conteggi della classificazione",
          "da": 28,
          "a": 31,
          "letture": [
            "sb3.2"
          ],
          "approfondimenti": []
        },
        {
          "id": "M17.08",
          "titolo": "Classi rare e frazioni indefinite",
          "da": 32,
          "a": 34,
          "letture": [
            "sb3.2"
          ],
          "approfondimenti": []
        },
        {
          "id": "M17.09",
          "titolo": "Il rischio come media di perdite",
          "da": 35,
          "a": 39,
          "letture": [
            "sb2.2"
          ],
          "approfondimenti": []
        },
        {
          "id": "M17.10",
          "titolo": "La parità nel quadrato continuo",
          "da": 40,
          "a": 44,
          "letture": [
            "sb3.2"
          ],
          "approfondimenti": []
        },
        {
          "id": "M17.11",
          "titolo": "Costi asimmetrici e media condizionata",
          "da": 45,
          "a": 48,
          "letture": [
            "sb3.2"
          ],
          "approfondimenti": []
        },
        {
          "id": "M17.12",
          "titolo": "La perdita logaritmica",
          "da": 49,
          "a": 54,
          "letture": [
            "sb9.3"
          ],
          "approfondimenti": []
        },
        {
          "id": "M17.13",
          "titolo": "La trasformazione logistica",
          "da": 55,
          "a": 58,
          "letture": [
            "sb9.3"
          ],
          "approfondimenti": []
        },
        {
          "id": "M17.14",
          "titolo": "Due passi di gradiente",
          "da": 59,
          "a": 62,
          "letture": [
            "sb9.3"
          ],
          "approfondimenti": []
        },
        {
          "id": "M17.15",
          "titolo": "Le etichette invertite",
          "da": 63,
          "a": 66,
          "letture": [
            "sb9.3"
          ],
          "approfondimenti": []
        },
        {
          "id": "M17.16",
          "titolo": "L’interazione fra le coordinate",
          "da": 67,
          "a": 70,
          "letture": [
            "sb9.2"
          ],
          "approfondimenti": []
        },
        {
          "id": "M17.17",
          "titolo": "Le equazioni normali",
          "da": 71,
          "a": 73,
          "letture": [
            "sb9.2"
          ],
          "approfondimenti": []
        },
        {
          "id": "M17.18",
          "titolo": "La normalizzazione della penalità",
          "da": 74,
          "a": 78,
          "letture": [
            "sb13"
          ],
          "approfondimenti": []
        },
        {
          "id": "M17.19",
          "titolo": "Una garanzia nel caso realizzabile",
          "da": 79,
          "a": 85,
          "letture": [
            "sb2.3"
          ],
          "approfondimenti": []
        },
        {
          "id": "M17.20",
          "titolo": "La garanzia agnostica",
          "da": 86,
          "a": 89,
          "letture": [
            "sb4.2"
          ],
          "approfondimenti": []
        },
        {
          "id": "M17.21",
          "titolo": "Dimensione VC ed esempi coerenti",
          "da": 90,
          "a": 97,
          "letture": [
            "sb6.2"
          ],
          "approfondimenti": []
        },
        {
          "id": "M17.22",
          "titolo": "La stima dei pesi e la validazione",
          "da": 98,
          "a": 103,
          "letture": [
            "sb13"
          ],
          "approfondimenti": []
        },
        {
          "id": "M17.23",
          "titolo": "Il confronto sulle repliche",
          "da": 104,
          "a": 108,
          "letture": [
            "sb2.2"
          ],
          "approfondimenti": []
        },
        {
          "id": "M17.24",
          "titolo": "Due rotazioni e una misura di parità",
          "da": 109,
          "a": 120,
          "letture": [
            "sb9.2"
          ],
          "approfondimenti": []
        }
      ],
      "titoli": [
        "Apprendimento statistico e decisione",
        "Le due letture di una coppia di Bell",
        "Indice del modulo",
        "Il registro delle preparazioni",
        "Le letture in base di calcolo",
        "Il cambio di base dei due rivelatori",
        "I segni che sopravvivono alla somma",
        "Le probabilità dei quattro vertici",
        "Il limite di un solo rivelatore",
        "Un campione bilanciato per il calcolo",
        "Le informazioni disponibili alla previsione",
        "Una previsione costante",
        "La frequenza attesa e il conteggio osservato",
        "Esercizio 1. Una diversa sorgente",
        "Soluzione 1. I due esiti della colonna sinistra",
        "Una retta come frontiera di decisione",
        "Le quattro sostituzioni",
        "Il ruolo del termine costante",
        "La distanza con segno dalla retta",
        "Il margine di un esempio etichettato",
        "Una retta che isola D",
        "Il punto medio di due esempi",
        "Due diagonali e un’unica origine",
        "L’errore minimo dipende dai pesi",
        "La scelta di una regola dai dati",
        "Esercizio 2. La distanza dalla soglia",
        "Soluzione 2. Il riscalamento dei coefficienti",
        "La matrice di confusione",
        "L’accuratezza sul campione",
        "Precisione e richiamo",
        "La specificità e la media fra classi",
        "Il punteggio F1",
        "Le frazioni con denominatore nullo",
        "Una classe rara nella popolazione",
        "La perdita per una singola previsione",
        "Il rischio sulla popolazione",
        "Il costo di mancare una preparazione",
        "Esercizio 3. Venti casi da esaminare",
        "Soluzione 3. Un errore che pesa tre volte",
        "Una distribuzione continua di ingressi",
        "Il rumore nel registro delle etichette",
        "La decisione di Bayes",
        "Il rischio irriducibile",
        "L’area degli errori della retta",
        "La soglia con costi asimmetrici",
        "Una probabilità intermedia",
        "La previsione di una quantità reale",
        "La media condizionata come minimo",
        "La perdita logaritmica",
        "Il minimo della perdita logaritmica",
        "Il prezzo di una probabilità imprecisa",
        "Il legame con l’entropia relativa",
        "Esercizio 4. Decisioni e probabilità",
        "Soluzione 4. Una soglia di tre quarti",
        "Dal punteggio alla probabilità",
        "Tre valori della sigmoide",
        "La perdita logistica in funzione del margine",
        "Il costo della retta sui quattro vertici",
        "Un parametro per il prodotto delle letture",
        "La derivata della perdita media",
        "Il primo passo di discesa",
        "Il secondo passo e il limite dei pesi",
        "Un minimo finito sui vertici rumorosi",
        "Il prodotto nel quadrato continuo",
        "Esercizio 5. Una sola etichetta invertita",
        "Soluzione 5. Il peso di tre conferme",
        "Una coordinata per l’interazione",
        "L’assenza di correlazione lineare",
        "Il miglior punteggio affine ai minimi quadrati",
        "La matrice dei dati trasformati",
        "Le equazioni normali",
        "I prodotti riga per colonna",
        "La soluzione e il controllo del residuo",
        "La regressione con penalità quadratica",
        "Il costo totale con penalità unitaria",
        "La scala di una variabile e la penalità",
        "Esercizio 6. La media al posto della somma",
        "Soluzione 6. Il fattore quattro",
        "Il rischio di una regola scelta dai dati",
        "Due regole in gara su un solo esempio",
        "La garanzia PAC nel caso realizzabile",
        "La probabilità di sfuggire al controllo",
        "Il limite per una famiglia finita",
        "Otto ipotesi e cinquantuno osservazioni",
        "Il guadagno di una stima più precisa",
        "Il caso agnostico con etichette rumorose",
        "Una stima uniforme per le perdite limitate",
        "Le due approssimazioni nell’eccesso di rischio",
        "Una garanzia agnostica per otto regole",
        "La dimensione di Vapnik e Chervonenkis",
        "Le otto etichette di un triangolo",
        "Quattro punti arbitrari nel piano",
        "La partizione di Radon",
        "Gli esempi quantistici coerenti",
        "L’ordine del numero di esempi",
        "Esercizio 7. Una garanzia più stringente",
        "Soluzione 7. Dimezzare la tolleranza",
        "Il protocollo della prova indipendente",
        "La generazione di un campione riproducibile",
        "Due regressioni con ingressi diversi",
        "Il metodo di Newton per la regressione",
        "Un passo numerico sulle prime 240 righe",
        "La scelta sulla validazione",
        "La prima previsione sulla prova finale",
        "Le ottanta decisioni della prima replica",
        "Le osservazioni vicine agli assi",
        "Il confronto appaiato su venti repliche",
        "L’incertezza della differenza media",
        "Il prodotto realizzato con due rotazioni",
        "Le quattro ampiezze e la misura congiunta",
        "La coincidenza sui quattro vertici",
        "La differenza all’interno del quadrato",
        "Il risultato di una singola misura",
        "La precisione al crescere delle ripetizioni",
        "Un punteggio piccolo vicino a un asse",
        "Esercizio 8. Un bilancio di esecuzioni",
        "Soluzione 8. Quattro ingressi e molte misure",
        "Guida alla lettura",
        "Esercizi e soluzioni",
        "Fonti e provenienza dei dati"
      ],
      "capitoli": [
        {
          "inizio": 2,
          "titolo": "Le due letture di una coppia di Bell",
          "codice": "01"
        },
        {
          "inizio": 16,
          "titolo": "Una retta come frontiera di decisione",
          "codice": "02"
        },
        {
          "inizio": 28,
          "titolo": "La matrice di confusione",
          "codice": "03"
        },
        {
          "inizio": 40,
          "titolo": "Una distribuzione continua di ingressi",
          "codice": "04"
        },
        {
          "inizio": 55,
          "titolo": "Dal punteggio alla probabilità",
          "codice": "05"
        },
        {
          "inizio": 67,
          "titolo": "Una coordinata per l’interazione",
          "codice": "06"
        },
        {
          "inizio": 79,
          "titolo": "Il rischio di una regola scelta dai dati",
          "codice": "07"
        },
        {
          "inizio": 98,
          "titolo": "Il protocollo della prova indipendente",
          "codice": "08"
        }
      ],
      "parti": [
        {
          "inizio": 1,
          "titolo": "Le misure e le etichette",
          "codice": "01",
          "etichetta": "CAPITOLO 01"
        },
        {
          "inizio": 16,
          "titolo": "Le soglie affini",
          "codice": "02",
          "etichetta": "CAPITOLO 02"
        },
        {
          "inizio": 28,
          "titolo": "La misura degli errori",
          "codice": "03",
          "etichetta": "CAPITOLO 03"
        },
        {
          "inizio": 40,
          "titolo": "La decisione di Bayes",
          "codice": "04",
          "etichetta": "CAPITOLO 04"
        },
        {
          "inizio": 55,
          "titolo": "La regressione logistica",
          "codice": "05",
          "etichetta": "CAPITOLO 05"
        },
        {
          "inizio": 67,
          "titolo": "La variabile di interazione",
          "codice": "06",
          "etichetta": "CAPITOLO 06"
        },
        {
          "inizio": 79,
          "titolo": "La generalizzazione",
          "codice": "07",
          "etichetta": "CAPITOLO 07"
        },
        {
          "inizio": 98,
          "titolo": "La prova indipendente",
          "codice": "08",
          "etichetta": "CAPITOLO 08"
        }
      ],
      "titoloIndice": "Indice degli otto capitoli",
      "ultimaVoce": "Fonti e provenienza dei dati",
      "qml": {
        "it": "Un registro conserva il segno con cui è stata preparata ogni coppia. Moltiplicando le due letture in base X possiamo recuperarlo, mentre chi osserva un solo rivelatore dispone di un bit equo. Il problema della parità nasce quando usiamo quelle letture per prevedere il segno nascosto.",
        "en": "For each Bell pair the source records the sign of the second amplitude. Either X measurement alone gives a fair bit, while the product of the two outcomes recovers the hidden sign. We can test the same classification rule on the four vertices of the square, on independent samples, and on a two-qubit circuit.",
        "esperimenti": [
          {
            "id": "M17.04",
            "it": "Soglie sul quadrato",
            "en": "Thresholds on the square"
          }
        ],
        "esercizi": [
          {
            "pagina": 14,
            "en": "Exercise 1. A different source"
          },
          {
            "pagina": 26,
            "en": "Exercise 2. Distance from the threshold"
          },
          {
            "pagina": 38,
            "en": "Exercise 3. Twenty cases to assess"
          },
          {
            "pagina": 53,
            "en": "Exercise 4. Decisions and probabilities"
          },
          {
            "pagina": 65,
            "en": "Exercise 5. A single flipped label"
          },
          {
            "pagina": 77,
            "en": "Exercise 6. Averaging instead of summing"
          },
          {
            "pagina": 96,
            "en": "Exercise 7. A tighter guarantee"
          },
          {
            "pagina": 116,
            "en": "Exercise 8. An execution budget"
          }
        ]
      }
    },
    {
      "numero": 18,
      "titolo": "Rappresentazione dei dati e algebra lineare",
      "introduzione": "I vettori (3, 4) e (6, 8) hanno norme diverse e danno lo stesso stato normalizzato. Per ricostruire una previsione numerica occorre conservare la scala dei dati e tener conto della probabilità di successo del circuito. Il confronto fra i quattro vertici del Modulo 17 conduce infine alla matrice di Gram del Modulo 19.",
      "pdf": "Slide/Modulo_18/Modulo_18.pdf",
      "inglese": {
        "titolo": "Data representation and linear algebra",
        "pdf": "Slide/Modulo_18/Modulo_18_en.pdf",
        "parti": [
          "Representing data",
          "Relative phase",
          "Encoding frequencies",
          "Data access",
          "Amplitude estimation",
          "Regression",
          "The HHL algorithm",
          "Spectral transformations"
        ],
        "titoli": [
          "Data representation and linear algebra",
          "A measurement that depends on the encoding",
          "Module contents",
          "A pair of integers in a register",
          "Preparation in the computational basis",
          "The direction of a vector",
          "Components as amplitudes",
          "The loss of scale",
          "The zero vector and the global sign",
          "The rotation that prepares a unit vector",
          "Two angles in two different spaces",
          "The mean of Pauli readings",
          "Choosing a representation",
          "Exercise 1. Exchanging the coordinates",
          "Solution 1. Permuting the indices",
          "The relative sign of the components",
          "Measurement in the X basis",
          "The two probability distributions",
          "One reading and one decision",
          "A continuous phase between the two extremes",
          "A circle of latitude on the Bloch sphere",
          "A purely imaginary amplitude",
          "Reconstructing the amplitudes",
          "Fluctuations in a hundred measurements",
          "A mixture with the same diagonal weights",
          "Exercise 2. A phase of one third of a turn",
          "Solution 2. The sign of the Y coordinate",
          "The input as a rotation angle",
          "Periodicity of the representation",
          "A scale for sensor data",
          "Two passes about the same axis",
          "A comparison at three points",
          "An adjustable intermediate gate",
          "Coefficients of the measured function",
          "Frequencies accessible to a gate",
          "The spectrum after repeated encoding",
          "Returning to the two readings",
          "Exercise 3. A constant and a second harmonic",
          "Solution 3. The lower limit of the response",
          "The data available at the input",
          "Coherent table lookup",
          "A superposition of addresses",
          "A rotation conditioned on the value",
          "Uncomputing the value register",
          "The probability of preparation",
          "The cost of independent attempts",
          "The cost of a loose bound",
          "Direct preparation on two qubits",
          "The two rotations on the second wire",
          "Processing the data before preparation",
          "Quantum random access memory",
          "Reusing a data structure",
          "Exercise 4. Four addresses and a flag",
          "Solution 4. The conditional distribution",
          "The plane of accepted and rejected branches",
          "Two reflections produce a rotation",
          "An initial probability of one quarter",
          "Checking the matrix product",
          "Calls needed for the reflection",
          "An unknown probability as a phase",
          "Readout on an eight-point grid",
          "The distribution of the estimate",
          "Probabilities of the estimated values",
          "Amplitude estimation error",
          "Exercise 5. Two precision guarantees",
          "Solution 5. Queries and independent trials",
          "Regression on the four vertices",
          "The objective and its gradient",
          "Products that determine the system",
          "The solution for every penalty",
          "Mean loss without the penalty",
          "Conditioning of the system",
          "Sensitivity to a perturbation",
          "Normalizing the coefficients",
          "Scale in the final prediction",
          "An interferometric readout of the sign",
          "Exercise 6. A different penalty",
          "Solution 6. A condition number of two",
          "Two eigenvalues in a single preparation",
          "The reference result",
          "Spectral decomposition of the inverse",
          "Register order in the HHL circuit",
          "Choosing the unitary evolution",
          "Controlled powers of the evolution",
          "The inverse transform separates both branches",
          "A rotation proportional to the reciprocal",
          "The state before uncomputation",
          "The cost of discarding the phase register",
          "Inverting phase estimation",
          "The branch containing the solution",
          "Inferring the norm from successes",
          "Choosing the rotation constant",
          "Eigenvalue precision",
          "Resources for the ideal circuit",
          "Spectral zeros and truncation",
          "Exercise 7. A right-hand side with opposite signs",
          "Solution 7. Preserving the relative sign",
          "A matrix in a unitary block",
          "The complementary block",
          "Action on the two basis states",
          "Singular values of the block",
          "Conditions for a polynomial transformation",
          "A polynomial for two singular values",
          "The maximum of the cubic polynomial",
          "The two modes and the limits of this example",
          "Probability of the transformed block",
          "An interval of possible eigenvalues",
          "The effect of normalization on error",
          "Sparsity and rank",
          "Classical access with weighted sampling",
          "A classical inner product estimate",
          "Sample count for the classical estimate",
          "The output format",
          "Accounting for a prediction",
          "The overlap between two inputs",
          "Exercise 8. Four comparisons with vertex A",
          "Solution 8. The first row of the Gram matrix",
          "Reading guide",
          "Exercises and solutions",
          "References and further reading"
        ],
        "lezioni": {
          "M18.01": {
            "titolo": "Encoding two integers",
            "verifica": [
              "Write 3 and 4, in that order, in two unsigned three-bit registers.",
              "The first register holds 011 and the second holds 100. Read the resulting string 011100 in two blocks."
            ]
          },
          "M18.02": {
            "titolo": "Direction and length",
            "verifica": [
              "Compare the states obtained from (3, 4) and (9, 12).",
              "Their norms are 5 and 15. Both vectors yield amplitudes 3/5 and 4/5. To recover the difference in scale we must retain the norm."
            ]
          },
          "M18.03": {
            "titolo": "From a unit vector to a rotation gate",
            "verifica": [
              "Find the probability of index zero given a mean Z reading of −0.28.",
              "If p is the probability of zero, then 2p − 1 = −0.28. Solving gives p = 0.72/2 = 0.36."
            ]
          },
          "M18.04": {
            "titolo": "Interference reveals the sign",
            "verifica": [
              "Given amplitudes 0.6 and −0.8, find the probability of the positive X outcome.",
              "The amplitudes sum to −0.2. After the Hadamard gate, the squared magnitude of the first component is 0.04/2 = 0.02."
            ]
          },
          "M18.05": {
            "titolo": "Complex phase on the Bloch sphere",
            "verifica": [
              "Find the three Pauli expectations for a phase of −π/2.",
              "The cosine vanishes and the sine is −1. The expectations of X, Y and Z are 0, −0.96 and −0.28, respectively."
            ]
          },
          "M18.06": {
            "titolo": "Fluctuations and loss of coherence",
            "verifica": [
              "With 400 copies and positive outcome probability 0.98, find the standard deviation of the sample mean of the signs.",
              "The standard deviation of the relative frequency is √(0.98 × 0.02 / 400) = 0.007. Converting frequencies to mean signs doubles this to 0.014."
            ]
          },
          "M18.07": {
            "titolo": "Periodicity and units of measurement",
            "verifica": [
              "On the scale from 10 to 30 °C, find the angle corresponding to 25 °C and the expectation of Z.",
              "The relative position is 15/20 = 3/4. The angle is 3π/4, whose cosine is −√2/2."
            ]
          },
          "M18.08": {
            "titolo": "Repeated encoding",
            "verifica": [
              "For x = π/2 and β = π/2, calculate the expectation after the three gates.",
              "The second harmonic has weight 1/2. Since cos π = −1, the expectation is 1/2 − 1/2 = 0."
            ]
          },
          "M18.09": {
            "titolo": "The spectrum of accessible frequencies",
            "verifica": [
              "Find the largest possible absolute frequency for three encodings generated by Y/2.",
              "Each eigenvalue difference has magnitude at most one. The sum of three differences therefore has magnitude at most three. Some coefficients may vanish."
            ]
          },
          "M18.10": {
            "titolo": "Reversible table lookup",
            "verifica": [
              "Apply the lookup of 011 twice to the target word 110.",
              "The first application gives 101. The second restores 110. This works for every initial word."
            ]
          },
          "M18.11": {
            "titolo": "Loading data into amplitudes",
            "verifica": [
              "Find the success probability for the vector (3, 4) with bound B = 5.",
              "The squared norm is 25 and the denominator is 2 × 25. Their ratio is 1/2."
            ]
          },
          "M18.12": {
            "titolo": "Tree-based state preparation and memory",
            "verifica": [
              "For (3, 4, 0, 12), find the probability that the first bit is zero.",
              "The left block has norm 5. Dividing 25 by the total squared norm, 169, gives about 0.14793."
            ]
          },
          "M18.13": {
            "titolo": "Grover rotation",
            "verifica": [
              "Starting from a success probability of 1/4, compute the probability after three iterations.",
              "The initial angle is π/6. After three iterations it is 7π/6, whose squared sine is 1/4."
            ]
          },
          "M18.14": {
            "titolo": "From probability to conjugate phases",
            "verifica": [
              "For p = 1/2, express the two phases in turns and find the exact outcomes on an eight-point grid.",
              "The angle is π/4. The phases are 1/4 and 3/4 of a turn, corresponding to indices 2 and 6."
            ]
          },
          "M18.15": {
            "titolo": "Guarantees for amplitude estimation",
            "verifica": [
              "For M = 128, count the elementary controlled applications of Q.",
              "The required powers double from 1 through 64. They sum to 127. State preparation and the inverse transform still have to be counted."
            ]
          },
          "M18.16": {
            "titolo": "The regression system",
            "verifica": [
              "Recompute the second component of the right-hand side using the column z/2.",
              "Each product with the ideal sign is z²/2 = 1/2. The four contributions add up to two."
            ]
          },
          "M18.17": {
            "titolo": "Sensitivity of the linear system",
            "verifica": [
              "For λ = 3, find the condition number and the data loss.",
              "The eigenvalues are 7 and 4, giving a ratio of 1.75. The loss is (3/4)²/2 = 9/32."
            ]
          },
          "M18.18": {
            "titolo": "Recovering a signed score",
            "verifica": [
              "Compare the probabilities of zero in the interference test at z = 1 and z = −1.",
              "The inner products are ±1/√5. The corresponding probabilities are about 0.72361 and 0.27639. Both fidelities equal 1/5."
            ]
          },
          "M18.19": {
            "titolo": "Phases of a diagonal system",
            "verifica": [
              "For eigenvalues 4 and 1 and a scale of eight, write the two three-bit phase words.",
              "The phases are 4/8 and 1/8. With the final swaps in the transform, the words are 100 and 001."
            ]
          },
          "M18.20": {
            "titolo": "Reciprocals and uncomputation",
            "verifica": [
              "For a solution proportional to (1, 4), compute the expectation of X after uncomputing the phase register.",
              "The normalized amplitudes have product 4/17. Twice its real part is 8/17. Discarding the register too early would give zero."
            ]
          },
          "M18.21": {
            "titolo": "Scale and cost of the solution",
            "verifica": [
              "With C = 1/2, success probability 17/128 and b = (1, 1), recover the solution norm.",
              "Divide √2 × √(17/128) by 1/2 to obtain √17/4, the same norm as for C = 1."
            ]
          },
          "M18.22": {
            "titolo": "Block encoding",
            "verifica": [
              "Check the norm of the column obtained by applying W to state 01.",
              "Its coefficients are 1/4 and √15/4. The squares sum to 1/16 + 15/16 = 1."
            ]
          },
          "M18.23": {
            "titolo": "Singular value transformation",
            "verifica": [
              "At t = 1/2, find the difference between the cubic and the rescaled reciprocal.",
              "The cubic gives 13/16 and the reciprocal gives 1/4. Their difference is 9/16. Exact interpolation at two chosen points does not ensure agreement throughout the interval."
            ]
          },
          "M18.24": {
            "titolo": "The classical comparison and the Gram matrix",
            "verifica": [
              "Find the second row of the Gram matrix on the four vertices and multiply it by the label vector.",
              "The row for B is (1/2, 1, 1/4, 1/2). Applying the label signs gives 1/2 − 1 − 1/4 + 1/2 = −1/4."
            ]
          }
        }
      },
      "pagine": 120,
      "edizione": "Ars Computandi Quantica",
      "lezioni": [
        {
          "id": "M18.01",
          "titolo": "La codifica dei due interi",
          "da": 1,
          "a": 5,
          "letture": [
            "one"
          ],
          "approfondimenti": []
        },
        {
          "id": "M18.02",
          "titolo": "Direzione e lunghezza",
          "da": 6,
          "a": 9,
          "letture": [
            "inner"
          ],
          "approfondimenti": []
        },
        {
          "id": "M18.03",
          "titolo": "Dal versore alla porta di rotazione",
          "da": 10,
          "a": 15,
          "letture": [
            "rot"
          ],
          "approfondimenti": []
        },
        {
          "id": "M18.04",
          "titolo": "Il segno rivelato dall’interferenza",
          "da": 16,
          "a": 19,
          "letture": [
            "w9.1"
          ],
          "approfondimenti": []
        },
        {
          "id": "M18.05",
          "titolo": "La fase complessa sulla sfera di Bloch",
          "da": 20,
          "a": 23,
          "letture": [
            "pauli"
          ],
          "approfondimenti": []
        },
        {
          "id": "M18.06",
          "titolo": "Fluttuazioni e perdita di coerenza",
          "da": 24,
          "a": 27,
          "letture": [
            "w4.1"
          ],
          "approfondimenti": []
        },
        {
          "id": "M18.07",
          "titolo": "Periodicità e unità di misura",
          "da": 28,
          "a": 30,
          "letture": [
            "rot"
          ],
          "approfondimenti": [],
          "articolo": {
            "autori": "Schuld, Sweke e Meyer",
            "arxiv": "2008.08605"
          }
        },
        {
          "id": "M18.08",
          "titolo": "La codifica ripetuta",
          "da": 31,
          "a": 34,
          "letture": [
            "rot"
          ],
          "approfondimenti": [],
          "articolo": {
            "autori": "Schuld, Sweke e Meyer",
            "arxiv": "2008.08605"
          }
        },
        {
          "id": "M18.09",
          "titolo": "Lo spettro delle frequenze accessibili",
          "da": 35,
          "a": 39,
          "letture": [
            "adj"
          ],
          "approfondimenti": [],
          "articolo": {
            "autori": "Schuld, Sweke e Meyer",
            "arxiv": "2008.08605"
          }
        },
        {
          "id": "M18.10",
          "titolo": "La tabella come operazione reversibile",
          "da": 40,
          "a": 42,
          "letture": [
            "comp"
          ],
          "approfondimenti": [],
          "articolo": {
            "autori": "Giovannetti, Lloyd e Maccone",
            "arxiv": "0708.1879"
          }
        },
        {
          "id": "M18.11",
          "titolo": "Il trasferimento del dato alle ampiezze",
          "da": 43,
          "a": 47,
          "letture": [
            "rot"
          ],
          "approfondimenti": [],
          "articolo": {
            "autori": "Giovannetti, Lloyd e Maccone",
            "arxiv": "0708.1879"
          }
        },
        {
          "id": "M18.12",
          "titolo": "Preparazione ad albero e memoria",
          "da": 48,
          "a": 54,
          "letture": [
            "comp"
          ],
          "approfondimenti": [],
          "articolo": {
            "autori": "Giovannetti, Lloyd e Maccone",
            "arxiv": "0708.1879"
          }
        },
        {
          "id": "M18.13",
          "titolo": "La rotazione di Grover",
          "da": 55,
          "a": 58,
          "letture": [
            "rot"
          ],
          "approfondimenti": [],
          "articolo": {
            "autori": "Brassard et al.",
            "arxiv": "quant-ph/0005055"
          }
        },
        {
          "id": "M18.14",
          "titolo": "Dalla probabilità alle fasi coniugate",
          "da": 59,
          "a": 61,
          "letture": [
            "adj"
          ],
          "approfondimenti": [],
          "articolo": {
            "autori": "Brassard et al.",
            "arxiv": "quant-ph/0005055"
          }
        },
        {
          "id": "M18.15",
          "titolo": "Le garanzie della stima di ampiezza",
          "da": 62,
          "a": 66,
          "letture": [
            "proj"
          ],
          "approfondimenti": [],
          "articolo": {
            "autori": "Brassard et al.",
            "arxiv": "quant-ph/0005055"
          }
        },
        {
          "id": "M18.16",
          "titolo": "Il sistema della regressione",
          "da": 67,
          "a": 70,
          "letture": [
            "sb9.2"
          ],
          "approfondimenti": [],
          "articolo": {
            "autori": "Wang",
            "arxiv": "1402.0660"
          }
        },
        {
          "id": "M18.17",
          "titolo": "La sensibilità del sistema",
          "da": 71,
          "a": 73,
          "letture": [
            "sb13"
          ],
          "approfondimenti": [],
          "articolo": {
            "autori": "Wang",
            "arxiv": "1402.0660"
          }
        },
        {
          "id": "M18.18",
          "titolo": "Il recupero del punteggio con segno",
          "da": 74,
          "a": 78,
          "letture": [
            "inner"
          ],
          "approfondimenti": [],
          "articolo": {
            "autori": "Wang",
            "arxiv": "1402.0660"
          }
        },
        {
          "id": "M18.19",
          "titolo": "Le fasi del sistema diagonale",
          "da": 79,
          "a": 85,
          "letture": [
            "adj"
          ],
          "approfondimenti": [],
          "articolo": {
            "autori": "Harrow, Hassidim e Lloyd",
            "arxiv": "0811.3171"
          }
        },
        {
          "id": "M18.20",
          "titolo": "Il reciproco e la cancellazione",
          "da": 86,
          "a": 90,
          "letture": [
            "proj"
          ],
          "approfondimenti": [],
          "articolo": {
            "autori": "Harrow, Hassidim e Lloyd",
            "arxiv": "0811.3171"
          }
        },
        {
          "id": "M18.21",
          "titolo": "La scala e il costo della soluzione",
          "da": 91,
          "a": 97,
          "letture": [
            "proj"
          ],
          "approfondimenti": [],
          "articolo": {
            "autori": "Harrow, Hassidim e Lloyd",
            "arxiv": "0811.3171"
          }
        },
        {
          "id": "M18.22",
          "titolo": "La codifica a blocchi",
          "da": 98,
          "a": 102,
          "letture": [
            "adj"
          ],
          "approfondimenti": [],
          "articolo": {
            "autori": "Gilyén et al.",
            "arxiv": "1806.01838"
          }
        },
        {
          "id": "M18.23",
          "titolo": "La trasformazione dei valori singolari",
          "da": 103,
          "a": 108,
          "letture": [
            "adj"
          ],
          "approfondimenti": [],
          "articolo": {
            "autori": "Gilyén et al.",
            "arxiv": "1806.01838"
          }
        },
        {
          "id": "M18.24",
          "titolo": "Il confronto classico e la matrice di Gram",
          "da": 109,
          "a": 120,
          "letture": [
            "sb9.2"
          ],
          "approfondimenti": [],
          "articolo": {
            "autori": "Chia, Lin e Wang",
            "arxiv": "1811.04852"
          }
        }
      ],
      "titoli": [
        "Rappresentazione dei dati e algebra lineare",
        "Una misura che dipende dalla codifica",
        "Indice del modulo",
        "La coppia di interi nel registro",
        "La preparazione in base di calcolo",
        "La direzione del vettore",
        "Le componenti diventano ampiezze",
        "La scala che scompare",
        "Il vettore nullo e il segno globale",
        "La rotazione che prepara il versore",
        "Due angoli in due spazi diversi",
        "La media delle letture di Pauli",
        "La scelta fra tre rappresentazioni",
        "Esercizio 1. Lo scambio delle coordinate",
        "Soluzione 1. La permutazione degli indici",
        "Il segno relativo delle componenti",
        "La misura nella base di X",
        "Le due distribuzioni di probabilità",
        "Una lettura e una decisione",
        "La fase continua fra i due estremi",
        "Il parallelo della sfera di Bloch",
        "Un’ampiezza puramente immaginaria",
        "La ricostruzione delle ampiezze",
        "Le fluttuazioni di cento misure",
        "Una miscela con gli stessi pesi diagonali",
        "Esercizio 2. La fase di un terzo di giro",
        "Soluzione 2. Il segno della coordinata Y",
        "L’ingresso come angolo di rotazione",
        "La periodicità della rappresentazione",
        "Una scala per i dati del sensore",
        "Due passaggi sullo stesso asse",
        "Il confronto in tre punti",
        "Una porta intermedia regolabile",
        "I coefficienti della funzione misurata",
        "Le frequenze accessibili a una porta",
        "Lo spettro dopo più codifiche",
        "Il ritorno alle due letture",
        "Esercizio 3. Una costante e una seconda armonica",
        "Soluzione 3. Il limite inferiore della risposta",
        "Il dato disponibile all’ingresso",
        "La lettura coerente di una tabella",
        "La sovrapposizione degli indirizzi",
        "Una rotazione condizionata dal valore",
        "La cancellazione del registro dei valori",
        "La probabilità di preparazione",
        "Il costo dei tentativi indipendenti",
        "Il costo di un limite poco preciso",
        "Una preparazione diretta su due qubit",
        "Le due rotazioni del secondo filo",
        "I dati da elaborare prima della preparazione",
        "Una memoria a indirizzamento quantistico",
        "Il riuso della struttura dati",
        "Esercizio 4. Quattro indirizzi e un indicatore",
        "Soluzione 4. La distribuzione condizionata",
        "Il piano dei rami accettati e scartati",
        "Due riflessioni producono una rotazione",
        "Un quarto di probabilità iniziale",
        "La verifica con il prodotto matriciale",
        "Le chiamate necessarie alla riflessione",
        "La probabilità ignota come fase",
        "La lettura su una griglia di otto punti",
        "La distribuzione della stima",
        "Le probabilità dei risultati della stima",
        "L’errore della stima di ampiezza",
        "Esercizio 5. Due garanzie di precisione",
        "Soluzione 5. Interrogazioni e prove indipendenti",
        "La regressione sui quattro vertici",
        "La funzione obiettivo e il gradiente",
        "I prodotti che determinano il sistema",
        "La soluzione per ogni penalità",
        "La perdita media senza la penalità",
        "Il condizionamento del sistema",
        "La sensibilità a una perturbazione",
        "La normalizzazione dei coefficienti",
        "La scala nella previsione finale",
        "Una lettura interferometrica del segno",
        "Esercizio 6. Una diversa penalità",
        "Soluzione 6. Un condizionamento pari a due",
        "Due autovalori nella stessa preparazione",
        "Il risultato di riferimento",
        "La scomposizione spettrale dell’inversa",
        "L’ordine dei registri del circuito HHL",
        "La scelta dell’evoluzione unitaria",
        "Le potenze controllate dell’evoluzione",
        "La trasformata inversa separa i due rami",
        "Una rotazione proporzionale al reciproco",
        "Lo stato prima della cancellazione",
        "Il costo di scartare il registro di fase",
        "L’inversa della stima di fase",
        "Il ramo che contiene la soluzione",
        "La norma ricavata dai successi",
        "La scelta della costante di rotazione",
        "La precisione degli autovalori",
        "Le risorse del circuito ideale",
        "Gli zeri dello spettro e la troncatura",
        "Esercizio 7. Un termine noto con segni opposti",
        "Soluzione 7. La coerenza del segno",
        "Una matrice nel blocco di un’unitaria",
        "Il blocco complementare",
        "L’azione sui due stati di base",
        "I valori singolari del blocco",
        "Le condizioni per la trasformazione polinomiale",
        "Un polinomio per due soli valori singolari",
        "Il massimo del polinomio cubico",
        "Il risultato sui due modi e il limite dell’esempio",
        "La probabilità del blocco trasformato",
        "Un intervallo di autovalori possibili",
        "L’effetto della normalizzazione sull’errore",
        "La sparsità e il rango",
        "L’accesso classico con campionamento pesato",
        "Una stima classica del prodotto interno",
        "Il numero di campioni della stima classica",
        "Il formato della risposta",
        "Il bilancio di una previsione",
        "La sovrapposizione fra due ingressi",
        "Esercizio 8. Quattro confronti con il vertice A",
        "Soluzione 8. La prima riga della matrice di Gram",
        "Guida alla lettura",
        "Esercizi e soluzioni",
        "Fonti e approfondimenti"
      ],
      "capitoli": [
        {
          "inizio": 2,
          "titolo": "Una misura che dipende dalla codifica",
          "codice": "01"
        },
        {
          "inizio": 16,
          "titolo": "Il segno relativo delle componenti",
          "codice": "02"
        },
        {
          "inizio": 28,
          "titolo": "L’ingresso come angolo di rotazione",
          "codice": "03"
        },
        {
          "inizio": 40,
          "titolo": "Il dato disponibile all’ingresso",
          "codice": "04"
        },
        {
          "inizio": 55,
          "titolo": "Il piano dei rami accettati e scartati",
          "codice": "05"
        },
        {
          "inizio": 67,
          "titolo": "La regressione sui quattro vertici",
          "codice": "06"
        },
        {
          "inizio": 79,
          "titolo": "Due autovalori nella stessa preparazione",
          "codice": "07"
        },
        {
          "inizio": 98,
          "titolo": "Una matrice nel blocco di un’unitaria",
          "codice": "08"
        }
      ],
      "parti": [
        {
          "inizio": 1,
          "titolo": "Le rappresentazioni del dato",
          "codice": "01",
          "etichetta": "CAPITOLO 01"
        },
        {
          "inizio": 16,
          "titolo": "La fase relativa",
          "codice": "02",
          "etichetta": "CAPITOLO 02"
        },
        {
          "inizio": 28,
          "titolo": "Le frequenze della codifica",
          "codice": "03",
          "etichetta": "CAPITOLO 03"
        },
        {
          "inizio": 40,
          "titolo": "L’accesso ai dati",
          "codice": "04",
          "etichetta": "CAPITOLO 04"
        },
        {
          "inizio": 55,
          "titolo": "La stima di ampiezza",
          "codice": "05",
          "etichetta": "CAPITOLO 05"
        },
        {
          "inizio": 67,
          "titolo": "La regressione",
          "codice": "06",
          "etichetta": "CAPITOLO 06"
        },
        {
          "inizio": 79,
          "titolo": "Il metodo HHL",
          "codice": "07",
          "etichetta": "CAPITOLO 07"
        },
        {
          "inizio": 98,
          "titolo": "La trasformazione spettrale",
          "codice": "08",
          "etichetta": "CAPITOLO 08"
        }
      ],
      "titoloIndice": "Indice degli otto capitoli",
      "ultimaVoce": "Fonti e approfondimenti",
      "qml": {
        "it": "I vettori (3, 4) e (6, 8) producono lo stesso stato normalizzato. Conserviamo anche la norma, seguiamo il ramo di successo di un sistema lineare e torniamo infine ai quattro vertici per calcolare le probabilità di sovrapposizione.",
        "en": "The vectors (3, 4) and (6, 8) have different norms and give the same normalized state. Recovering a numerical prediction requires keeping track of the scale of the data and the success probability of the circuit. Comparing the four vertices from Module 17 through their squared overlaps leads to the Gram matrix of Module 19.",
        "esperimenti": [
          {
            "id": "M18.05",
            "it": "Fase e misura",
            "en": "Phase and measurement"
          },
          {
            "id": "M18.20",
            "it": "Ramo di successo di HHL",
            "en": "HHL success branch"
          }
        ],
        "esercizi": [
          {
            "pagina": 14,
            "en": "Exercise 1. Exchanging the coordinates"
          },
          {
            "pagina": 26,
            "en": "Exercise 2. A phase of one third of a turn"
          },
          {
            "pagina": 38,
            "en": "Exercise 3. A constant and a second harmonic"
          },
          {
            "pagina": 53,
            "en": "Exercise 4. Four addresses and a flag"
          },
          {
            "pagina": 65,
            "en": "Exercise 5. Two precision guarantees"
          },
          {
            "pagina": 77,
            "en": "Exercise 6. A different penalty"
          },
          {
            "pagina": 96,
            "en": "Exercise 7. A right-hand side with opposite signs"
          },
          {
            "pagina": 116,
            "en": "Exercise 8. Four comparisons with vertex A"
          }
        ]
      }
    },
    {
      "numero": 19,
      "titolo": "Kernel quantistici e apprendimento non supervisionato",
      "introduzione": "Le sedici probabilità di ritorno fra i quattro vertici formano la matrice di Gram. Due kernel possono coincidere su tutti i vertici e dare previsioni diverse all’interno del quadrato. Togliendo le etichette, la stessa geometria permette di confrontare i raggruppamenti e di studiare le componenti principali.",
      "pdf": "Slide/Modulo_19/Modulo_19.pdf",
      "inglese": {
        "titolo": "Quantum kernels and unsupervised learning",
        "pdf": "Slide/Modulo_19/Modulo_19_en.pdf",
        "parti": [
          "The fidelity kernel",
          "Spectrum of the Gram matrix",
          "Kernel regression",
          "Separation margins",
          "Finite measurement budgets",
          "Cluster geometry",
          "Principal components",
          "Quantum data access"
        ],
        "titoli": [
          "Quantum kernels and unsupervised learning",
          "The square and the first row of the matrix",
          "Module contents",
          "Coordinates and parity",
          "A meridian on the Bloch sphere",
          "The circuit score",
          "The return measurement",
          "The difference between two angles",
          "Four possible outcomes",
          "The projector as a feature",
          "A complex phase in the calculation",
          "An explicit real feature map",
          "Distance in feature space",
          "Exercise 1. The center of the square",
          "Solution 1. Four equal distances",
          "The matrix of comparisons",
          "Positivity of the Gram matrix",
          "Two factors of the matrix",
          "Sums and differences",
          "Four orthogonal directions",
          "The action on parity",
          "Angular scale and the spectrum",
          "Two limiting geometries",
          "Sensitivity of the inverse",
          "The norm of an interpolant",
          "Exercise 2. A sixty-degree angle",
          "Solution 2. A smaller penalty for parity",
          "Regression in feature space",
          "Projection onto the observed features",
          "Functions generated by the kernel",
          "The system for the coefficients",
          "The parity coefficients",
          "The minimum value of the objective",
          "Filtering the eigenvectors",
          "Prediction at a new point",
          "An identity over the entire square",
          "Comparison along a diagonal",
          "Exercise 3. A penalty that preserves the score",
          "Solution 3. The relation between angle and penalty",
          "The separating hyperplane",
          "Normalizing the constraints",
          "The dual problem",
          "Inner products in the dual",
          "The symmetric solution",
          "An optimality certificate",
          "Support vectors",
          "The decision boundary in the input plane",
          "Hinge loss",
          "Bounding the multipliers",
          "Matching scores under two losses",
          "Comparison with a Gaussian kernel",
          "Two extensions of the same matrix",
          "Exercise 4. A wider band",
          "Solution 4. Vertices inside the band",
          "Return frequencies",
          "Resolving two comparisons",
          "Simultaneous error control for the matrix",
          "The cost of a larger matrix",
          "An estimate that loses positivity",
          "Correcting the spectrum",
          "Propagation through the regularized system",
          "Uncertainty in a prediction",
          "Concentration of comparisons",
          "A rare event in twenty dimensions",
          "Exercise 5. At least one return",
          "Solution 5. Two precision criteria",
          "The square without labels",
          "The centroid of a group",
          "Splitting on the first coordinate",
          "Grouping by parity",
          "Partitions with one isolated vertex",
          "Choosing a single feature",
          "Updating assignments",
          "The mean in feature space",
          "Cost with the fidelity kernel",
          "An identity for within-group variation",
          "Exercise 6. A group of three features",
          "Solution 6. Comparing seven partitions",
          "Directions of maximum variance",
          "The Rayleigh quotient",
          "Covariance of the square",
          "Stretching the first axis",
          "Class information after projection",
          "Singular values of the data matrix",
          "Rank-one reconstruction",
          "A lower bound on reconstruction error",
          "Returning to the Gram matrix",
          "Subtracting the means",
          "The spectrum after centering",
          "From the centered matrix to covariance",
          "Principal coordinates of the vertices",
          "Dropping the parity direction",
          "Centering a new comparison",
          "The transformed center",
          "A coordinate that recovers the score",
          "Exercise 7. Variance at a different angle",
          "Solution 7. The relative weight of parity",
          "The density matrix of the data",
          "Preparing a mixture from rows",
          "Tracing out the index register",
          "Two distinct spectral problems",
          "A partial swap between registers",
          "The partial trace after a swap",
          "A numerical swap step",
          "Density matrix exponentiation",
          "Checking the population error",
          "Reading eigenphases",
          "A grid of eight values",
          "Spectral measurement probabilities",
          "Distances to centers and data access",
          "An interference test for distance",
          "Stability of an assignment",
          "An assignment that changes a centroid",
          "The cost of returning classical centers",
          "Learning the angle",
          "Exercise 8. Updating the angle",
          "Solution 8. Changes in three quantities",
          "Reading guide",
          "Exercises and solutions",
          "References and further reading"
        ],
        "lezioni": {
          "M19.01": {
            "titolo": "Encoding the four vertices",
            "verifica": [
              "With θ = π/6, calculate the circuit scores at B and D.",
              "At the two endpoints the sine takes values ±1/2. At B the signs differ, giving −1/4. At D both are negative, giving 1/4."
            ]
          },
          "M19.02": {
            "titolo": "Return probability",
            "verifica": [
              "For θ = π/3, find the probabilities of 00, 01, 10 and 11 when comparing A and D.",
              "Each wire gives zero with probability 1/4. Multiplying the single-wire probabilities gives 1/16, 3/16, 3/16 and 9/16, which sum to one."
            ]
          },
          "M19.03": {
            "titolo": "Projectors and real features",
            "verifica": [
              "Find the distance between the feature vectors of A and D when θ = π/4.",
              "The kernel equals 1/4. For two unit vectors the squared distance is 2 − 2/4 = 3/2. Taking the square root gives √(3/2)."
            ]
          },
          "M19.04": {
            "titolo": "Structure of the Gram matrix",
            "verifica": [
              "Compute row C for q = 3/4.",
              "A and D share an edge with C. B lies across the diagonal. In the order A, B, C, D the row is (3/4, 9/16, 1, 3/4)."
            ]
          },
          "M19.05": {
            "titolo": "Parity eigendirections",
            "verifica": [
              "What fraction of the trace of K belongs to parity at θ = π/4?",
              "Before centering, the parity eigenvalue is 1/4 and the trace is four, giving 1/16. Centering reduces the trace to 7/4, so the fraction rises to 1/7."
            ]
          },
          "M19.06": {
            "titolo": "Condition number and norm",
            "verifica": [
              "At θ = π/3, find the ratio of the largest eigenvalue to the smallest.",
              "At q = 1/4 the extreme eigenvalues are 25/16 and 9/16. Their ratio is 25/9, about 2.78."
            ]
          },
          "M19.07": {
            "titolo": "The regression problem",
            "verifica": [
              "For 240 observations, convert the penalty λ = 0.24 from a sum of squared errors to a mean squared error.",
              "Dividing the entire objective by 240 changes the coefficient to 0.24/240 = 0.001 and preserves the minimizer."
            ]
          },
          "M19.08": {
            "titolo": "The spectral filter",
            "verifica": [
              "For θ = π/4 and λ = 3/4, find the score at A.",
              "The parity eigenvalue is 1/4. Adding the penalty gives one, so the coefficient vector is y. Multiplying by K gives a score of 1/4 at A."
            ]
          },
          "M19.09": {
            "titolo": "Prediction on the square",
            "verifica": [
              "For θ = π/4 and λ = 1/4, compare the kernel and product predictions at (1/2, −1/2).",
              "The kernel gives −sin²(π/8), about −0.14645. Half the product gives −1/8 = −0.125. Both predict the negative class."
            ]
          },
          "M19.10": {
            "titolo": "The hyperplane and its constraints",
            "verifica": [
              "Find the geometric margin when the normal has norm five and the minimum label times score is two.",
              "The minimum distance is 2/5 = 0.4. Halving both the normal and the intercept preserves the distance and sets the minimum label times score to one."
            ]
          },
          "M19.11": {
            "titolo": "An optimality certificate for the SVM",
            "verifica": [
              "In the hard-margin problem, check the dual value when all four multipliers equal four.",
              "The multipliers sum to sixteen. The quadratic form equals 16 times yᵀKy, hence sixteen. The dual value is 16 − 16/2 = 8, matching the primal cost."
            ]
          },
          "M19.12": {
            "titolo": "The penalty and the Gaussian kernel",
            "verifica": [
              "For C = 2 and scores y/2, calculate the total slack and its penalty.",
              "Each label times score is 1/2. The four slacks sum to two and the penalty is four. Adding half the squared norm raises the total cost to six."
            ]
          },
          "M19.13": {
            "titolo": "Precision of pairwise comparisons",
            "verifica": [
              "With 1,600 runs per pair, find the standard deviation of the difference between the edge and diagonal estimates.",
              "The two samples are independent, so the variance is (1/4 + 3/16)/1600. Its square root is √7/160, about 0.01654."
            ]
          },
          "M19.14": {
            "titolo": "Positive semidefiniteness of estimates",
            "verifica": [
              "Add 0.2 to each diagonal entry in the example on page 59. How does the smallest eigenvalue change?",
              "All eigenvalues increase by 0.2. The smallest goes from about −0.177 to 0.023. Each diagonal entry now equals 1.2."
            ]
          },
          "M19.15": {
            "titolo": "Kernel concentration",
            "verifica": [
              "Two strings differ in twelve positions. For θ = π/4, find the expected number of returns in 4,096 trials.",
              "Each difference contributes a factor of 1/2. The probability is 1/4096, giving one expected return. The probability of no returns is still about 0.368."
            ]
          },
          "M19.16": {
            "titolo": "Clustering cost",
            "verifica": [
              "Compute the cost of the edge partition using A and C as centers in place of the centroids.",
              "The centers contribute zero and B and D contribute four each, for a total of eight. Moving the centers to the means reduces the cost to four."
            ]
          },
          "M19.17": {
            "titolo": "Seven partitions of the square",
            "verifica": [
              "Count the ways to split four distinct points into two unordered nonempty groups.",
              "Fix A in the first group. Each remaining point has two choices. Excluding the case where all join A leaves 2³ − 1 = 7 partitions."
            ]
          },
          "M19.18": {
            "titolo": "Distance to the centroid in feature space",
            "verifica": [
              "For q = 1/4, compare edge and diagonal clustering costs in feature space.",
              "The edge cost is 2(1 − 1/4) = 3/2. The diagonal cost is 2(1 − 1/16) = 15/8. The difference is 3/8."
            ]
          },
          "M19.19": {
            "titolo": "Principal directions",
            "verifica": [
              "Triple the first coordinate of the square. Find the fraction of variance explained by the first component.",
              "The covariance matrix has diagonal entries 9 and 1. The first component accounts for 9/10, or 90% of the total variance."
            ]
          },
          "M19.20": {
            "titolo": "Low-rank approximation",
            "verifica": [
              "For the rectangle on page 82, compute the total squared error when retaining only the second component.",
              "We discard the first singular value, four. Its square gives a cost of sixteen, compared with four for the optimal solution."
            ]
          },
          "M19.21": {
            "titolo": "Centering and kernel PCA",
            "verifica": [
              "At θ = π/4, compute the centered inner product of A and B.",
              "From the entry 1/2, subtract two means of 9/16 and add back the grand mean of 9/16. The result is −1/16."
            ]
          },
          "M19.22": {
            "titolo": "Preparing a density matrix",
            "verifica": [
              "For the rectangle stretched by a factor of three along the first axis, find the populations of the covariance state.",
              "The covariance matrix has trace ten. Dividing by ten gives populations 0.9 and 0.1. Normalization preserves the eigenvectors."
            ]
          },
          "M19.23": {
            "titolo": "Partial swap and phase estimation",
            "verifica": [
              "Starting with population 1/2, compute the population after a partial swap with the rectangle state at δ = π/4.",
              "The commutator has zero diagonal. The squared sine and cosine both equal 1/2. The new population is (0.5 + 0.8)/2 = 0.65."
            ]
          },
          "M19.24": {
            "titolo": "Distances in q-means and the circuit parameter",
            "verifica": [
              "For centers (±1, 0) and t = 0.02, can an absolute error of 0.03 in each squared distance reverse their order?",
              "The gap is 4 × 0.02 = 0.08. The two error bounds sum to 0.06. Since 0.08 exceeds 0.06, the center on the right remains closer."
            ]
          }
        }
      },
      "pagine": 120,
      "edizione": "Ars Computandi Quantica",
      "lezioni": [
        {
          "id": "M19.01",
          "titolo": "La codifica dei quattro vertici",
          "da": 1,
          "a": 6,
          "letture": [
            "rot"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "Havlíček et al.",
            "url": "https://arxiv.org/abs/1804.11326"
          }
        },
        {
          "id": "M19.02",
          "titolo": "La probabilità di ritorno",
          "da": 7,
          "a": 9,
          "letture": [
            "adj"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "Havlíček et al.",
            "url": "https://arxiv.org/abs/1804.11326"
          }
        },
        {
          "id": "M19.03",
          "titolo": "Proiettori e caratteristiche reali",
          "da": 10,
          "a": 15,
          "letture": [
            "inner"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "Schuld",
            "url": "https://arxiv.org/abs/2101.11020"
          }
        },
        {
          "id": "M19.04",
          "titolo": "La struttura della matrice di Gram",
          "da": 16,
          "a": 18,
          "letture": [
            "tensor"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "Schuld",
            "url": "https://arxiv.org/abs/2101.11020"
          }
        },
        {
          "id": "M19.05",
          "titolo": "Le direzioni proprie della parità",
          "da": 19,
          "a": 22,
          "letture": [
            "eig"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "Schuld",
            "url": "https://arxiv.org/abs/2101.11020"
          }
        },
        {
          "id": "M19.06",
          "titolo": "Il condizionamento e la norma",
          "da": 23,
          "a": 27,
          "letture": [
            "svd"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "Schuld",
            "url": "https://arxiv.org/abs/2101.11020"
          }
        },
        {
          "id": "M19.07",
          "titolo": "Il problema di regressione",
          "da": 28,
          "a": 31,
          "letture": [
            "sb9.2"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "Schuld",
            "url": "https://arxiv.org/abs/2101.11020"
          }
        },
        {
          "id": "M19.08",
          "titolo": "Il filtro spettrale",
          "da": 32,
          "a": 34,
          "letture": [
            "sb13"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "Schuld",
            "url": "https://arxiv.org/abs/2101.11020"
          }
        },
        {
          "id": "M19.09",
          "titolo": "La previsione sul quadrato",
          "da": 35,
          "a": 39,
          "letture": [
            "inner"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "Schuld",
            "url": "https://arxiv.org/abs/2101.11020"
          }
        },
        {
          "id": "M19.10",
          "titolo": "L’iperpiano e i vincoli",
          "da": 40,
          "a": 43,
          "letture": [
            "sb9.1"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "Cortes e Vapnik",
            "url": "https://doi.org/10.1007/BF00994018"
          }
        },
        {
          "id": "M19.11",
          "titolo": "Il certificato della SVM",
          "da": 44,
          "a": 47,
          "letture": [
            "sb9.1"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "Cortes e Vapnik",
            "url": "https://doi.org/10.1007/BF00994018"
          }
        },
        {
          "id": "M19.12",
          "titolo": "La penalità e il kernel gaussiano",
          "da": 48,
          "a": 54,
          "letture": [
            "sb13"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "Cortes e Vapnik",
            "url": "https://doi.org/10.1007/BF00994018"
          }
        },
        {
          "id": "M19.13",
          "titolo": "La precisione dei confronti",
          "da": 55,
          "a": 58,
          "letture": [
            "sb4.2"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "Thanasilp et al.",
            "url": "https://arxiv.org/abs/2208.11060"
          }
        },
        {
          "id": "M19.14",
          "titolo": "La positività delle stime",
          "da": 59,
          "a": 62,
          "letture": [
            "eig"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "Thanasilp et al.",
            "url": "https://arxiv.org/abs/2208.11060"
          }
        },
        {
          "id": "M19.15",
          "titolo": "La concentrazione del kernel",
          "da": 63,
          "a": 66,
          "letture": [
            "sb4.2"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "Thanasilp et al.",
            "url": "https://arxiv.org/abs/2208.11060"
          }
        },
        {
          "id": "M19.16",
          "titolo": "Il costo dei raggruppamenti",
          "da": 67,
          "a": 70,
          "letture": [
            "inner"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "Lloyd",
            "url": "https://www.stat.cmu.edu/~rnugent/PCMI2016/papers/LloydKMeans.pdf"
          }
        },
        {
          "id": "M19.17",
          "titolo": "Le sette partizioni del quadrato",
          "da": 71,
          "a": 73,
          "letture": [
            "sb2.1"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "Lloyd",
            "url": "https://www.stat.cmu.edu/~rnugent/PCMI2016/papers/LloydKMeans.pdf"
          }
        },
        {
          "id": "M19.18",
          "titolo": "La distanza dal centro nello spazio del kernel",
          "da": 74,
          "a": 78,
          "letture": [
            "inner"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "Lloyd",
            "url": "https://www.stat.cmu.edu/~rnugent/PCMI2016/papers/LloydKMeans.pdf"
          }
        },
        {
          "id": "M19.19",
          "titolo": "Le direzioni principali",
          "da": 79,
          "a": 83,
          "letture": [
            "eig"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "Schölkopf, Smola e Müller",
            "url": "https://alex.smola.org/papers/1998/SchSmoMul98.pdf"
          }
        },
        {
          "id": "M19.20",
          "titolo": "L’approssimazione di rango ridotto",
          "da": 84,
          "a": 86,
          "letture": [
            "svd"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "Schölkopf, Smola e Müller",
            "url": "https://alex.smola.org/papers/1998/SchSmoMul98.pdf"
          }
        },
        {
          "id": "M19.21",
          "titolo": "Il centraggio e la kernel PCA",
          "da": 87,
          "a": 97,
          "letture": [
            "mat"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "Schölkopf, Smola e Müller",
            "url": "https://alex.smola.org/papers/1998/SchSmoMul98.pdf"
          }
        },
        {
          "id": "M19.22",
          "titolo": "La preparazione della matrice densità",
          "da": 98,
          "a": 101,
          "letture": [
            "rho"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "Lloyd, Mohseni e Rebentrost",
            "url": "https://arxiv.org/abs/1307.0401"
          }
        },
        {
          "id": "M19.23",
          "titolo": "Lo scambio parziale e la stima di fase",
          "da": 102,
          "a": 109,
          "letture": [
            "red"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "Lloyd, Mohseni e Rebentrost",
            "url": "https://arxiv.org/abs/1307.0401"
          }
        },
        {
          "id": "M19.24",
          "titolo": "Le distanze in q-means e il parametro del circuito",
          "da": 110,
          "a": 120,
          "letture": [
            "inner"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "Kerenidis et al.",
            "url": "https://arxiv.org/abs/1812.03584"
          }
        }
      ],
      "titoli": [
        "Kernel quantistici e apprendimento non supervisionato",
        "Il quadrato e la prima riga della matrice",
        "Indice del modulo",
        "Le coordinate e la parità",
        "Il meridiano percorso da un qubit",
        "Il punteggio del circuito",
        "La misura di ritorno",
        "La differenza fra due angoli",
        "I quattro esiti della prova",
        "Il proiettore come caratteristica",
        "Una fase complessa nella verifica",
        "Una rappresentazione reale esplicita",
        "La distanza nello spazio delle caratteristiche",
        "Esercizio 1. Il centro del quadrato",
        "Soluzione 1. Quattro distanze uguali",
        "La matrice dei confronti",
        "La positività della matrice di Gram",
        "I due fattori della matrice",
        "La somma e la differenza",
        "Le quattro direzioni ortogonali",
        "L’azione sulla parità",
        "La scala angolare e lo spettro",
        "Due geometrie limite",
        "La sensibilità dell’inversione",
        "Una metrica costruita con il kernel",
        "Esercizio 2. Un angolo di sessanta gradi",
        "Soluzione 2. Una parità meno penalizzata",
        "La regressione nello spazio delle caratteristiche",
        "La proiezione sui dati osservati",
        "Le funzioni generate dal kernel",
        "Il sistema per i coefficienti",
        "I coefficienti della parità",
        "Il valore del criterio al minimo",
        "Il filtro sulle direzioni proprie",
        "La previsione in un punto nuovo",
        "L’identità su tutto il quadrato",
        "Il confronto sulla diagonale",
        "Esercizio 3. La penalità che conserva il punteggio",
        "Soluzione 3. La relazione fra angolo e penalità",
        "L’iperpiano di separazione",
        "La normalizzazione dei vincoli",
        "Il problema duale",
        "Il ruolo dei prodotti scalari",
        "La soluzione simmetrica",
        "Un certificato di ottimalità",
        "I vettori di supporto",
        "La frontiera nel piano degli ingressi",
        "La perdita a cerniera",
        "Il limite sui moltiplicatori",
        "Lo stesso punteggio con due perdite",
        "Un confronto con il kernel gaussiano",
        "Due estensioni della stessa matrice",
        "Esercizio 4. Una fascia più larga",
        "Soluzione 4. I vertici interni alla fascia",
        "La frequenza dei ritorni",
        "La risoluzione di due confronti",
        "L’errore simultaneo sulla matrice",
        "Il costo di una matrice più grande",
        "Una stima che perde la positività",
        "La correzione dello spettro",
        "La propagazione al sistema regolarizzato",
        "L’incertezza su una previsione",
        "La concentrazione dei confronti",
        "Un evento raro in venti dimensioni",
        "Esercizio 5. Almeno un ritorno",
        "Soluzione 5. Due criteri di precisione",
        "Il quadrato senza etichette",
        "Il centroide di un gruppo",
        "La divisione secondo la prima coordinata",
        "La divisione secondo la parità",
        "Le partizioni con un vertice isolato",
        "La scelta di una sola caratteristica",
        "L’aggiornamento delle assegnazioni",
        "La media nello spazio delle caratteristiche",
        "Il costo con il kernel di fedeltà",
        "L’identità della dispersione",
        "Esercizio 6. Il gruppo di tre caratteristiche",
        "Soluzione 6. Il confronto fra le sette partizioni",
        "Le direzioni di massima varianza",
        "Il criterio di Rayleigh",
        "La covarianza del quadrato",
        "La dilatazione del primo asse",
        "La classe dopo la proiezione",
        "I valori singolari della matrice dei dati",
        "La ricostruzione di rango uno",
        "Il limite inferiore per la ricostruzione",
        "Il ritorno alla matrice di Gram",
        "Le medie da sottrarre",
        "Lo spettro dopo il centraggio",
        "Dalla matrice centrata alla covarianza",
        "Le coordinate principali dei quattro vertici",
        "La perdita della direzione di parità",
        "Il centraggio di un nuovo confronto",
        "Il centro dopo la trasformazione",
        "La coordinata che restituisce il punteggio",
        "Esercizio 7. La varianza con un altro angolo",
        "Soluzione 7. Il peso relativo della parità",
        "La matrice densità associata ai dati",
        "Una preparazione a partire dalle righe",
        "La traccia sul registro degli indici",
        "Due problemi spettrali distinti",
        "Lo scambio parziale fra due registri",
        "La traccia dopo lo scambio",
        "Un passo numerico dello scambio",
        "L’esponenziale di una matrice densità",
        "Il controllo dell’errore sulle popolazioni",
        "La lettura delle fasi proprie",
        "La griglia di otto valori",
        "La distribuzione della misura spettrale",
        "La distanza dai centri e il modello di accesso",
        "Una prova di interferenza per la distanza",
        "La stabilità dell’assegnazione",
        "Un’assegnazione che cambia il centroide",
        "Il costo di ottenere centri classici",
        "La scelta dell’angolo come problema di apprendimento",
        "Esercizio 8. Un aggiornamento dell’angolo",
        "Soluzione 8. La variazione di tre quantità",
        "Guida alla lettura",
        "Esercizi e soluzioni",
        "Fonti e approfondimenti"
      ],
      "capitoli": [
        {
          "inizio": 2,
          "titolo": "Il quadrato e la prima riga della matrice",
          "codice": "01"
        },
        {
          "inizio": 16,
          "titolo": "La matrice dei confronti",
          "codice": "02"
        },
        {
          "inizio": 28,
          "titolo": "La regressione nello spazio delle caratteristiche",
          "codice": "03"
        },
        {
          "inizio": 40,
          "titolo": "L’iperpiano di separazione",
          "codice": "04"
        },
        {
          "inizio": 55,
          "titolo": "La frequenza dei ritorni",
          "codice": "05"
        },
        {
          "inizio": 67,
          "titolo": "Il quadrato senza etichette",
          "codice": "06"
        },
        {
          "inizio": 79,
          "titolo": "Le direzioni di massima varianza",
          "codice": "07"
        },
        {
          "inizio": 98,
          "titolo": "La matrice densità associata ai dati",
          "codice": "08"
        }
      ],
      "parti": [
        {
          "inizio": 1,
          "titolo": "Il kernel di fedeltà",
          "codice": "01",
          "etichetta": "CAPITOLO 01"
        },
        {
          "inizio": 16,
          "titolo": "Lo spettro della matrice di Gram",
          "codice": "02",
          "etichetta": "CAPITOLO 02"
        },
        {
          "inizio": 28,
          "titolo": "La regressione con kernel",
          "codice": "03",
          "etichetta": "CAPITOLO 03"
        },
        {
          "inizio": 40,
          "titolo": "Il margine di separazione",
          "codice": "04",
          "etichetta": "CAPITOLO 04"
        },
        {
          "inizio": 55,
          "titolo": "Le misure finite",
          "codice": "05",
          "etichetta": "CAPITOLO 05"
        },
        {
          "inizio": 67,
          "titolo": "La geometria dei gruppi",
          "codice": "06",
          "etichetta": "CAPITOLO 06"
        },
        {
          "inizio": 79,
          "titolo": "Le componenti principali",
          "codice": "07",
          "etichetta": "CAPITOLO 07"
        },
        {
          "inizio": 98,
          "titolo": "L’accesso quantistico ai dati",
          "codice": "08",
          "etichetta": "CAPITOLO 08"
        }
      ],
      "titoloIndice": "Indice degli otto capitoli",
      "ultimaVoce": "Fonti e approfondimenti",
      "qml": {
        "it": "Le sedici sovrapposizioni dei vertici formano la matrice di Gram. Due kernel possono avere la stessa matrice sui dati di addestramento e dare previsioni diverse su un punto interno. La stessa geometria permette di confrontare partizioni del quadrato.",
        "en": "The sixteen return probabilities between the four vertices form the Gram matrix. Two kernels can agree at every vertex and predict different values inside the square. Without labels, the same geometry lets us compare clusters and study principal components.",
        "esperimenti": [
          {
            "id": "M19.09",
            "it": "Previsioni sul quadrato",
            "en": "Predictions on the square"
          },
          {
            "id": "M19.18",
            "it": "Costo dei gruppi",
            "en": "Clustering cost"
          }
        ],
        "esercizi": [
          {
            "pagina": 14,
            "en": "Exercise 1. The center of the square"
          },
          {
            "pagina": 26,
            "en": "Exercise 2. A sixty-degree angle"
          },
          {
            "pagina": 38,
            "en": "Exercise 3. A penalty that preserves the score"
          },
          {
            "pagina": 53,
            "en": "Exercise 4. A wider band"
          },
          {
            "pagina": 65,
            "en": "Exercise 5. At least one return"
          },
          {
            "pagina": 77,
            "en": "Exercise 6. A group of three features"
          },
          {
            "pagina": 96,
            "en": "Exercise 7. Variance at a different angle"
          },
          {
            "pagina": 116,
            "en": "Exercise 8. Updating the angle"
          }
        ]
      }
    },
    {
      "numero": 20,
      "titolo": "Reti neurali quantistiche e apprendimento per rinforzo",
      "introduzione": "Dopo un passo di discesa, sul vertice A la perdita scende da 0,125 a circa 0,08027. I segni previsti sui quattro vertici rimangono gli stessi. Quando il circuito sceglie un’azione e riceve un premio casuale, la stima del gradiente permette di modificare la probabilità delle azioni.",
      "pdf": "Slide/Modulo_20/Modulo_20.pdf",
      "inglese": {
        "titolo": "Quantum neural networks and reinforcement learning",
        "pdf": "Slide/Modulo_20/Modulo_20_en.pdf",
        "parti": [
          "Circuit readout",
          "The loss gradient",
          "Measurements and data",
          "Optimization methods",
          "Geometry of quantum states",
          "Actions and rewards",
          "The policy gradient",
          "Action values"
        ],
        "titoli": [
          "Quantum neural networks and reinforcement learning",
          "The first step on the loss curve",
          "Module contents",
          "Coordinates and parity labels",
          "State preparation and prediction",
          "A rotation on each qubit",
          "The four amplitudes at vertex A",
          "Measuring parity",
          "A product of expectations",
          "Reading parity with a CNOT",
          "How the gate changes the state",
          "Choosing an observable",
          "A classical layer after measurement",
          "Exercise 1. Prediction on the right edge",
          "Solution 1. The second angle",
          "Loss on the four vertices",
          "Prediction and loss derivatives",
          "Varying one rotation",
          "The parameter-shift rule",
          "Contribution from the first wire",
          "Adding the two contributions",
          "A misleading simultaneous shift",
          "A shortcut at the vertices",
          "Two frequencies inside the square",
          "Order of operations in the loss",
          "Exercise 2. A point on the diagonal",
          "Solution 2. Scaling the angles",
          "Estimating a mean by repeated measurement",
          "Five sets of counts",
          "From measurement records to a gradient",
          "Uncertainty in a product",
          "Bias in estimating the loss",
          "Returning to the data from Module 17",
          "Choosing the number of steps",
          "Testing on the eighty held-out points",
          "The decision boundary stays fixed",
          "The mean paired difference",
          "Exercise 3. Four hundred measurements",
          "Solution 3. Two independent batches",
          "Descent along the tangent",
          "The second iteration",
          "Overshooting the minimum",
          "Stochastic gradients on two examples",
          "Batch size per step",
          "Remembering past gradients",
          "Adam’s two moving averages",
          "Normalizing the first step",
          "The second adaptive step",
          "Two independent parameters",
          "Simultaneous perturbation in SPSA",
          "Two perturbation directions",
          "The cost of smaller perturbations",
          "Exercise 4. The cost of an update",
          "Solution 4. Settings and preparations",
          "Distance traveled by the state",
          "Orthogonal component of the differential",
          "The metric matrix",
          "Metric for real rotations",
          "Constraining the parameters to agree",
          "A metric for multiple inputs",
          "The quantum natural gradient",
          "Two steps with the same coefficient",
          "Two parameters for a single rotation",
          "The minimum norm solution",
          "Exercise 5. Diagonal regularization",
          "Solution 5. Error in the null direction",
          "Choosing under uncertain rewards",
          "A policy as a Born distribution",
          "Joint probabilities of action and reward",
          "Expected reward",
          "Gradient ascent",
          "A vanishing derivative at the worst choice",
          "Exploring with a random choice",
          "A coin with matching probability",
          "Cumulative cost of decisions",
          "A gradient from two batches of trials",
          "Exercise 6. The cost of exploration",
          "Solution 6. The two policy endpoints",
          "Gradient of the current policy",
          "The two log derivatives",
          "Averaging over the four branches",
          "Updating after one reward",
          "Subtracting a baseline",
          "Four updates with a baseline",
          "Variance without a baseline",
          "Minimum variance baseline",
          "Estimating a baseline from the same data",
          "Updating with a centered reward",
          "A sequence of decisions",
          "Discounted return along a trajectory",
          "Probability of a trajectory",
          "Rewards following an action",
          "Contributions of two decisions",
          "State value as a baseline",
          "Separating actor and critic",
          "Exercise 7. An episode without a final reward",
          "Solution 7. Correcting the second term",
          "Value of the first action",
          "Value under the current policy",
          "Bellman optimality equation",
          "A tabular Q-learning update",
          "Repeating the same update",
          "A terminal transition",
          "Observed action and target action",
          "Bias introduced by maximization",
          "A network for action values",
          "Computing the two outputs",
          "The target network",
          "Effect of a shared parameter",
          "Comparing the network with the table",
          "Reusing observed transitions",
          "Counting circuit executions",
          "Conditions for the tabular result",
          "Coherent access to the environment",
          "Resolving a weak signal",
          "Exercise 8. Precision of the derivative",
          "Solution 8. Measurements and problem size",
          "Reading guide",
          "Exercises and solutions",
          "References and further reading"
        ],
        "lezioni": {
          "M20.01": {
            "titolo": "Predictions at the vertices of the square",
            "verifica": [
              "Which sign does the classifier assign to (−1, 1) at θ = π/4?",
              "The two Bloch coordinates have opposite signs. Their product is −1/2, so the predicted class is negative."
            ]
          },
          "M20.02": {
            "titolo": "Rotations and the four amplitudes",
            "verifica": [
              "Both odd outcomes have probability 1/8. Find the expectation of ZZ.",
              "Odd parity has weight 1/4 and even parity has weight 3/4. Subtracting the odd weight from the even weight gives 1/2."
            ]
          },
          "M20.03": {
            "titolo": "The CNOT gate and the classical layer",
            "verifica": [
              "We measure ZZ after the CNOT. Which input bit determines the outcome?",
              "The parity of a and a ⊕ b is b. The expectation therefore depends only on the second input."
            ]
          },
          "M20.04": {
            "titolo": "Derivative of the quadratic loss",
            "verifica": [
              "Find the loss derivative when f = −0.5, y = −1 and the derivative of f is −1.",
              "The residual f − y is 0.5. Multiplying it by −1 gives −0.5."
            ]
          },
          "M20.05": {
            "titolo": "Two occurrences of one parameter",
            "verifica": [
              "At A, why does each derivative contribution equal 0.5 when θ = π/4?",
              "Each half-difference is −0.5 and the derivative of its gate angle is −1. Each product equals 0.5 and the two add up to one."
            ]
          },
          "M20.06": {
            "titolo": "Circuit frequencies",
            "verifica": [
              "At (1, 1/2), which frequencies occur in the product of sines?",
              "The product formula contains cosines of the difference and the sum of the arguments. The frequencies are 1/2 and 3/2."
            ]
          },
          "M20.07": {
            "titolo": "Counts and gradient variance",
            "verifica": [
              "Find the mean parity for 77 positive outcomes in 100 measurements.",
              "There are 23 negative outcomes. The count difference is 54, giving a mean of 0.54."
            ]
          },
          "M20.08": {
            "titolo": "Estimated loss and validation",
            "verifica": [
              "Why do we use the middle 80 rows of the sample to select the steps?",
              "The first 240 rows train the model. We reserve the last 80 to estimate its performance after selection."
            ]
          },
          "M20.09": {
            "titolo": "Decision boundary and final test",
            "verifica": [
              "How can the loss decrease while the decisions stay the same?",
              "For angles strictly between zero and π, the sine preserves the sign of each scaled coordinate on this square. The score can move closer to its label without crossing zero."
            ]
          },
          "M20.10": {
            "titolo": "Gradient descent and stochastic gradients",
            "verifica": [
              "Starting at π/4, find the displacement for a derivative of −0.5 and a step size of 0.2.",
              "The change is −0.2 × (−0.5) = 0.1 radians. The updated angle is about 0.88540."
            ]
          },
          "M20.11": {
            "titolo": "Momentum and Adam",
            "verifica": [
              "Find the bias-corrected moments at the first Adam step for g = −0.5.",
              "The raw averages are −0.05 and 0.0025. Dividing by 0.1 and 0.01 respectively gives −0.5 and 0.25."
            ]
          },
          "M20.12": {
            "titolo": "Simultaneous perturbation",
            "verifica": [
              "Why can SPSA give zero in the direction (1, −1) at the symmetric point?",
              "The two perturbations exchange the coordinates. The product of sines stays the same, so the losses coincide."
            ]
          },
          "M20.13": {
            "titolo": "Distance between pure states",
            "verifica": [
              "Find the distance between a state and the same state multiplied by a global phase.",
              "Their inner product has magnitude one. Its inverse cosine is zero."
            ]
          },
          "M20.14": {
            "titolo": "Metric for a shared parameter",
            "verifica": [
              "Evaluate the metric at the point with coordinates 1/2 and 1/2.",
              "Add the squares of the two coordinates and divide by four. This gives 1/8."
            ]
          },
          "M20.15": {
            "titolo": "Redundant directions and the pseudoinverse",
            "verifica": [
              "If the circuit depends only on a + b, find the minimum-norm update that increases the sum by 0.4.",
              "Equal increments of 0.2 achieve the required sum while eliminating the component along (1, −1)."
            ]
          },
          "M20.16": {
            "titolo": "A two-action policy",
            "verifica": [
              "Action one is chosen with probability 1/4. Find the probability of a unit reward.",
              "The two branches contribute 0.75 × 0.2 and 0.25 × 0.8. Their sum is 0.35."
            ]
          },
          "M20.17": {
            "titolo": "Derivatives and exploration",
            "verifica": [
              "With θ = 0 and uniform exploration in 10% of trials, find the effective probability of choosing one.",
              "The circuit always chooses zero. Exploration contributes half of 0.1, giving 0.05."
            ]
          },
          "M20.18": {
            "titolo": "Regret and shifted trials",
            "verifica": [
              "Compute the expected regret over 100 trials at θ = π/3.",
              "The optimal choice yields 0.8 on average and the policy yields 0.35. The cumulative gap is 100 × 0.45 = 45."
            ]
          },
          "M20.19": {
            "titolo": "Log derivatives and REINFORCE",
            "verifica": [
              "At θ = π/3 with no baseline, find the contribution from choosing action 1 and receiving reward one.",
              "The observed product is √3. Multiplying by the joint probability 0.2 gives a contribution of about 0.34641 to the mean."
            ]
          },
          "M20.20": {
            "titolo": "Choosing a baseline",
            "verifica": [
              "Which constant baseline minimizes the gradient variance at θ = π/3?",
              "The variance is (b − 0.65)² + 0.16. It reaches its minimum of 0.16 at b = 0.65."
            ]
          },
          "M20.21": {
            "titolo": "Trajectories and state value",
            "verifica": [
              "With rewards 0.2 and 1 and discount factor 0.9, find the returns at the two decisions.",
              "The second return is 1. Working backwards, the first is 0.2 + 0.9 × 1 = 1.1."
            ]
          },
          "M20.22": {
            "titolo": "The Bellman equation and Q-learning",
            "verifica": [
              "An entry contains 0.40, the target is 0.92 and the step size is 0.25. Compute the updated estimate.",
              "Multiply the difference 0.52 by one quarter. Adding the resulting 0.13 to the old estimate gives 0.53."
            ]
          },
          "M20.23": {
            "titolo": "Action-value networks",
            "verifica": [
              "Why does updating the shared parameter also change the output for the unchosen action?",
              "The two outputs depend on the same cosine with opposite signs. Their sum is one, so a change in the first induces the opposite change in the second."
            ]
          },
          "M20.24": {
            "titolo": "Access assumptions and measurement precision",
            "verifica": [
              "How many preparations are needed to estimate the derivative on page 115 with standard deviation 0.005?",
              "The variance is 1.4998 divided by 4S. Requiring it to be at most 0.005² gives at least 14,998 measurements for each of the two settings, or 29,996 preparations."
            ]
          }
        }
      },
      "pagine": 120,
      "edizione": "Ars Computandi Quantica",
      "lezioni": [
        {
          "id": "M20.01",
          "titolo": "La previsione sui vertici del quadrato",
          "da": 1,
          "a": 5,
          "letture": [
            "sb2.1"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "Schuld et al.",
            "url": "https://arxiv.org/abs/1811.11184"
          }
        },
        {
          "id": "M20.02",
          "titolo": "Le rotazioni e le quattro ampiezze",
          "da": 6,
          "a": 9,
          "letture": [
            "rot"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "Schuld et al.",
            "url": "https://arxiv.org/abs/1811.11184"
          }
        },
        {
          "id": "M20.03",
          "titolo": "La CNOT e lo strato classico",
          "da": 10,
          "a": 15,
          "letture": [
            "ctrl"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "Schuld et al.",
            "url": "https://arxiv.org/abs/1811.11184"
          }
        },
        {
          "id": "M20.04",
          "titolo": "La derivata della perdita quadratica",
          "da": 16,
          "a": 18,
          "letture": [
            "sb2.3"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "Schuld et al.",
            "url": "https://arxiv.org/abs/1811.11184"
          }
        },
        {
          "id": "M20.05",
          "titolo": "Le due occorrenze del parametro",
          "da": 19,
          "a": 22,
          "letture": [
            "rot"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "Schuld et al.",
            "url": "https://arxiv.org/abs/1811.11184"
          }
        },
        {
          "id": "M20.06",
          "titolo": "Le frequenze del circuito",
          "da": 23,
          "a": 27,
          "letture": [
            "pauli"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "Schuld et al.",
            "url": "https://arxiv.org/abs/1811.11184"
          }
        },
        {
          "id": "M20.07",
          "titolo": "I conteggi e la varianza del gradiente",
          "da": 28,
          "a": 31,
          "letture": [
            "meas"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "Schuld et al.",
            "url": "https://arxiv.org/abs/1811.11184"
          }
        },
        {
          "id": "M20.08",
          "titolo": "La perdita stimata e la validazione",
          "da": 32,
          "a": 34,
          "letture": [
            "sb2.2"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "Schuld et al.",
            "url": "https://arxiv.org/abs/1811.11184"
          }
        },
        {
          "id": "M20.09",
          "titolo": "La frontiera di decisione e la prova finale",
          "da": 35,
          "a": 39,
          "letture": [
            "sb2.3"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "Schuld et al.",
            "url": "https://arxiv.org/abs/1811.11184"
          }
        },
        {
          "id": "M20.10",
          "titolo": "La discesa e il gradiente stocastico",
          "da": 40,
          "a": 44,
          "letture": [
            "sb2.1"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "Kingma e Ba",
            "url": "https://arxiv.org/abs/1412.6980"
          }
        },
        {
          "id": "M20.11",
          "titolo": "La quantità di moto e Adam",
          "da": 45,
          "a": 48,
          "letture": [
            "sb2.3"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "Kingma e Ba",
            "url": "https://arxiv.org/abs/1412.6980"
          }
        },
        {
          "id": "M20.12",
          "titolo": "La perturbazione simultanea",
          "da": 49,
          "a": 54,
          "letture": [
            "mat"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "Spall",
            "url": "https://www.jhuapl.edu/spsa/pdf-spsa/spall_tac92.pdf"
          }
        },
        {
          "id": "M20.13",
          "titolo": "La distanza fra stati puri",
          "da": 55,
          "a": 58,
          "letture": [
            "inner"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "Stokes et al.",
            "url": "https://arxiv.org/abs/1909.02108"
          }
        },
        {
          "id": "M20.14",
          "titolo": "La metrica del parametro condiviso",
          "da": 59,
          "a": 62,
          "letture": [
            "tensor"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "Stokes et al.",
            "url": "https://arxiv.org/abs/1909.02108"
          }
        },
        {
          "id": "M20.15",
          "titolo": "Le direzioni ridondanti e la pseudoinversa",
          "da": 63,
          "a": 66,
          "letture": [
            "eig"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "Stokes et al.",
            "url": "https://arxiv.org/abs/1909.02108"
          }
        },
        {
          "id": "M20.16",
          "titolo": "Una politica a due azioni",
          "da": 67,
          "a": 70,
          "letture": [
            "meas"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "Jerbi et al.",
            "url": "https://arxiv.org/abs/2103.05577"
          }
        },
        {
          "id": "M20.17",
          "titolo": "La derivata e l’esplorazione",
          "da": 71,
          "a": 74,
          "letture": [
            "rot"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "Jerbi et al.",
            "url": "https://arxiv.org/abs/2103.05577"
          }
        },
        {
          "id": "M20.18",
          "titolo": "Il rimpianto e le prove traslate",
          "da": 75,
          "a": 78,
          "letture": [
            "ev"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "Jerbi et al.",
            "url": "https://arxiv.org/abs/2103.05577"
          }
        },
        {
          "id": "M20.19",
          "titolo": "Le derivate logaritmiche e REINFORCE",
          "da": 79,
          "a": 82,
          "letture": [
            "meas"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "Williams",
            "url": "https://doi.org/10.1007/BF00992696"
          }
        },
        {
          "id": "M20.20",
          "titolo": "La scelta del riferimento",
          "da": 83,
          "a": 88,
          "letture": [
            "ev"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "Williams",
            "url": "https://doi.org/10.1007/BF00992696"
          }
        },
        {
          "id": "M20.21",
          "titolo": "Le traiettorie e il valore dello stato",
          "da": 89,
          "a": 97,
          "letture": [],
          "approfondimenti": [],
          "fonte": {
            "autori": "Jerbi et al.",
            "url": "https://arxiv.org/abs/2103.05577"
          }
        },
        {
          "id": "M20.22",
          "titolo": "L’equazione di Bellman e Q-learning",
          "da": 98,
          "a": 105,
          "letture": [],
          "approfondimenti": [],
          "fonte": {
            "autori": "Watkins e Dayan",
            "url": "https://doi.org/10.1007/BF00992698"
          }
        },
        {
          "id": "M20.23",
          "titolo": "Le reti per il valore delle azioni",
          "da": 106,
          "a": 112,
          "letture": [
            "ev"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "Skolik, Jerbi e Dunjko",
            "url": "https://arxiv.org/abs/2103.15084"
          }
        },
        {
          "id": "M20.24",
          "titolo": "Le ipotesi di accesso e la precisione delle misure",
          "da": 113,
          "a": 120,
          "letture": [
            "meas"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "Jerbi et al.",
            "url": "https://arxiv.org/abs/2212.09328"
          }
        }
      ],
      "titoli": [
        "Reti neurali quantistiche e apprendimento per rinforzo",
        "Il primo passo sul grafico della perdita",
        "Indice del modulo",
        "Le coordinate e il segno della parità",
        "Lo stato e la previsione della rete",
        "La rotazione di ciascun qubit",
        "Le quattro ampiezze al vertice A",
        "La misura della parità",
        "Il prodotto delle due medie",
        "La CNOT come lettura della parità",
        "L’effetto della porta sullo stato",
        "La scelta dell’osservabile",
        "Uno strato classico dopo la misura",
        "Esercizio 1. La previsione sul lato destro",
        "Soluzione 1. Il secondo angolo",
        "La perdita sui quattro vertici",
        "La derivata della previsione e quella della perdita",
        "Una sola rotazione variabile",
        "La regola di traslazione del parametro",
        "Il contributo del primo filo",
        "La somma sui due fili",
        "Una traslazione simultanea ingannevole",
        "Una scorciatoia valida ai vertici",
        "Due frequenze all’interno del quadrato",
        "L’ordine delle operazioni nella perdita",
        "Esercizio 2. Un punto della diagonale",
        "Soluzione 2. La scala degli angoli",
        "Una media stimata con misure ripetute",
        "Cinque serie di conteggi",
        "Dal registro di misura al gradiente",
        "L’incertezza del prodotto",
        "La distorsione nella stima della perdita",
        "Il ritorno ai dati del Modulo 17",
        "La scelta del numero di passi",
        "La prova sugli ottanta punti accantonati",
        "La frontiera di decisione rimane fissa",
        "La media delle differenze appaiate",
        "Esercizio 3. Una stima con quattrocento misure",
        "Soluzione 3. Le due serie indipendenti",
        "La discesa lungo la tangente",
        "La seconda iterazione",
        "Un passo oltre il minimo",
        "Il gradiente stocastico su due dati",
        "La dimensione del campione per passo",
        "La memoria dei gradienti precedenti",
        "Le due medie mobili di Adam",
        "La normalizzazione del primo passo",
        "Il secondo passo adattivo",
        "Due parametri indipendenti",
        "La perturbazione simultanea di SPSA",
        "Le due direzioni di perturbazione",
        "Il costo di ridurre la perturbazione",
        "Esercizio 4. Il costo di un aggiornamento",
        "Soluzione 4. Configurazioni e preparazioni",
        "La distanza percorsa dallo stato",
        "La componente ortogonale del differenziale",
        "La matrice della metrica",
        "La metrica delle rotazioni reali",
        "Il vincolo di un parametro comune",
        "Una metrica per più ingressi",
        "Il gradiente naturale quantistico",
        "Due passi a parità di coefficiente",
        "Due parametri per una sola rotazione",
        "La soluzione di norma minima",
        "Esercizio 5. Una diagonale regolarizzata",
        "Soluzione 5. L’errore nella direzione nulla",
        "Una scelta con ricompensa incerta",
        "La politica come distribuzione di Born",
        "Le probabilità congiunte di azione e premio",
        "La media delle ricompense",
        "La salita del gradiente",
        "Una derivata nulla nella scelta peggiore",
        "L’esplorazione con una scelta casuale",
        "Una moneta con la stessa probabilità",
        "Il costo accumulato delle scelte",
        "Un gradiente da due gruppi di prove",
        "Esercizio 6. Il costo dell’esplorazione",
        "Soluzione 6. I due estremi della politica",
        "Il gradiente della politica corrente",
        "Le due derivate logaritmiche",
        "La media sui quattro rami",
        "Un aggiornamento dopo un solo premio",
        "La sottrazione di un riferimento",
        "I quattro incrementi con riferimento",
        "La varianza senza riferimento",
        "Il riferimento di varianza minima",
        "Una stima del riferimento dagli stessi dati",
        "L’aggiornamento con il premio centrato",
        "Una sequenza di decisioni",
        "Il ritorno scontato di una traiettoria",
        "La probabilità di un percorso",
        "I premi successivi all’azione",
        "Il contributo delle due decisioni",
        "Il valore dello stato come riferimento",
        "La separazione fra attore e critico",
        "Esercizio 7. Un episodio senza premio finale",
        "Soluzione 7. La correzione del secondo termine",
        "Il valore della prima azione",
        "Il valore sotto la politica corrente",
        "L’equazione di ottimalità di Bellman",
        "L’aggiornamento tabellare di Q-learning",
        "La ripetizione dello stesso aggiornamento",
        "Una transizione terminale",
        "L’azione eseguita e quella nel bersaglio",
        "L’errore introdotto dal massimo",
        "Una rete per i valori delle azioni",
        "Il calcolo delle due uscite",
        "La rete bersaglio",
        "L’effetto di un parametro condiviso",
        "La differenza rispetto alla tabella",
        "Il riuso delle transizioni osservate",
        "Il numero di esecuzioni del circuito",
        "Le condizioni del risultato tabellare",
        "L’accesso coerente all’ambiente",
        "La risoluzione di un segnale debole",
        "Esercizio 8. La precisione della derivata",
        "Soluzione 8. Le misure e la scala del problema",
        "Guida alla lettura",
        "Esercizi e soluzioni",
        "Fonti e approfondimenti"
      ],
      "capitoli": [
        {
          "inizio": 2,
          "titolo": "Il primo passo sul grafico della perdita",
          "codice": "01"
        },
        {
          "inizio": 16,
          "titolo": "La perdita sui quattro vertici",
          "codice": "02"
        },
        {
          "inizio": 28,
          "titolo": "Una media stimata con misure ripetute",
          "codice": "03"
        },
        {
          "inizio": 40,
          "titolo": "La discesa lungo la tangente",
          "codice": "04"
        },
        {
          "inizio": 55,
          "titolo": "La distanza percorsa dallo stato",
          "codice": "05"
        },
        {
          "inizio": 67,
          "titolo": "Una scelta con ricompensa incerta",
          "codice": "06"
        },
        {
          "inizio": 79,
          "titolo": "Il gradiente della politica corrente",
          "codice": "07"
        },
        {
          "inizio": 98,
          "titolo": "Il valore della prima azione",
          "codice": "08"
        }
      ],
      "parti": [
        {
          "inizio": 1,
          "titolo": "La lettura del circuito",
          "codice": "01",
          "etichetta": "CAPITOLO 01"
        },
        {
          "inizio": 16,
          "titolo": "Il gradiente della perdita",
          "codice": "02",
          "etichetta": "CAPITOLO 02"
        },
        {
          "inizio": 28,
          "titolo": "Le misure e i dati",
          "codice": "03",
          "etichetta": "CAPITOLO 03"
        },
        {
          "inizio": 40,
          "titolo": "I metodi di ottimizzazione",
          "codice": "04",
          "etichetta": "CAPITOLO 04"
        },
        {
          "inizio": 55,
          "titolo": "La geometria degli stati",
          "codice": "05",
          "etichetta": "CAPITOLO 05"
        },
        {
          "inizio": 67,
          "titolo": "Le azioni e le ricompense",
          "codice": "06",
          "etichetta": "CAPITOLO 06"
        },
        {
          "inizio": 79,
          "titolo": "Il gradiente della politica",
          "codice": "07",
          "etichetta": "CAPITOLO 07"
        },
        {
          "inizio": 98,
          "titolo": "Il valore delle azioni",
          "codice": "08",
          "etichetta": "CAPITOLO 08"
        }
      ],
      "titoloIndice": "Indice degli otto capitoli",
      "ultimaVoce": "Fonti e approfondimenti",
      "qml": {
        "it": "Facendo variare l’angolo delle due rotazioni, troviamo che un passo di discesa riduce la perdita anche quando il segno delle quattro risposte resta invariato. La stima del gradiente torna nella scelta fra azioni con premi aleatori.",
        "en": "After one gradient step the loss at vertex A falls from 0.125 to about 0.08027. The predicted signs at all four vertices stay the same. When the circuit selects an action and receives a random reward, estimating the gradient lets us update the action probabilities.",
        "esperimenti": [
          {
            "id": "M20.05",
            "it": "Discesa e gradiente naturale",
            "en": "Ordinary and natural gradients"
          },
          {
            "id": "M20.20",
            "it": "Premi di due azioni",
            "en": "Rewards for two actions"
          }
        ],
        "esercizi": [
          {
            "pagina": 14,
            "en": "Exercise 1. Prediction on the right edge"
          },
          {
            "pagina": 26,
            "en": "Exercise 2. A point on the diagonal"
          },
          {
            "pagina": 38,
            "en": "Exercise 3. Four hundred measurements"
          },
          {
            "pagina": 53,
            "en": "Exercise 4. The cost of an update"
          },
          {
            "pagina": 65,
            "en": "Exercise 5. Diagonal regularization"
          },
          {
            "pagina": 77,
            "en": "Exercise 6. The cost of exploration"
          },
          {
            "pagina": 96,
            "en": "Exercise 7. An episode without a final reward"
          },
          {
            "pagina": 116,
            "en": "Exercise 8. Precision of the derivative"
          }
        ]
      }
    },
    {
      "numero": 21,
      "titolo": "Addestrabilità e generalizzazione",
      "introduzione": "Con 400 misure per configurazione, la derivata di 0,01 del Modulo 20 ha un errore standard di circa 0,03062. Per distinguere l’incertezza della misura dalla variabilità dei dati, confrontiamo sei modelli sugli stessi punti del quadrato e studiamo come la soglia modifichi gli errori sui fiori di Iris.",
      "pdf": "Slide/Modulo_21/Modulo_21.pdf",
      "inglese": {
        "titolo": "Trainability and generalization",
        "pdf": "Slide/Modulo_21/Modulo_21_en.pdf",
        "parti": [
          "Measurement precision",
          "Gradient concentration",
          "Variability of estimates",
          "Kernel concentration",
          "Risk on new data",
          "Comparing models on the square",
          "Differences between models",
          "Testing on Iris"
        ],
        "titoli": [
          "Trainability and generalization",
          "Slope and measurement precision",
          "Module contents",
          "The sign of a measurement",
          "Standard error of the mean",
          "The cost of halving uncertainty",
          "The difference between two readings",
          "Two equal expectations",
          "A point near the diagonal",
          "Inferring the sign from counts",
          "Probability of a wrong direction",
          "A measurement budget",
          "Three distinct experiments",
          "Exercise 1. Unequal batch sizes",
          "Solution 1. The optimal split",
          "A growing family of circuits",
          "Two observables on one state",
          "The contribution of the remaining wires",
          "Averaging over initializations",
          "Second moment of a height",
          "Variance of the global derivative",
          "Concentration around zero",
          "The meaning of a barren plateau",
          "Averaging local costs",
          "Random circuits and Haar moments",
          "Exercise 2. The gradient norm",
          "Solution 2. Summing the squares",
          "Variation across circuits and measurements",
          "Residual measurement variance",
          "A trial with eight qubits",
          "Simulating initializations",
          "Comparing with the exact formula",
          "Choosing the initialization range",
          "A width that depends on size",
          "The region influencing a measurement",
          "Assumptions on depth",
          "Attenuation due to noise",
          "Exercise 3. Hidden dispersion",
          "Solution 3. Trials per shift",
          "Return to the initial state",
          "Fidelity as a product",
          "Statistics of random pairs",
          "Concentration of fidelities",
          "Relative spread",
          "Probability of seeing no returns",
          "Distinguishing two pairs",
          "The Gram matrix of a sample",
          "The same kernel on bounded data",
          "A specified subset of pairs",
          "Computing the first fidelity",
          "Error across the remaining pairs",
          "Evaluations on new inputs",
          "Exercise 4. At least one return",
          "Solution 4. A fixed pair and a random pair",
          "Risk on new examples",
          "A rule fixed before testing",
          "Choosing after seeing data",
          "A bound for losses between zero and one",
          "Selecting among ten candidates",
          "Continuous circuit families",
          "Loss as an expectation",
          "Counting trainable gates",
          "Reusing gates",
          "Distance from the initial circuit",
          "Exercise 5. Four gates and two small changes",
          "Solution 5. The smallest of five terms",
          "The square dataset",
          "Clean and corrupted labels",
          "Separating the data",
          "Two logistic regressions",
          "The support vector machine",
          "Fidelity kernel regression",
          "Training the circuit scale",
          "Testing with and without a CNOT",
          "Choices for the first noisy run",
          "The first test point",
          "Exercise 6. One decision and three losses",
          "Solution 6. Residuals for a negative label",
          "Eighty decisions in the first test",
          "Testing without label flips",
          "Testing with noisy labels",
          "Comparing scores",
          "Checking the circuit identity",
          "Comparing two methods within each run",
          "Variability of the differences",
          "An interval for the mean difference",
          "Comparing the other families",
          "Probabilities and the Brier score",
          "Observed frequency at a given prediction",
          "Summarizing calibration gaps",
          "Cost of one prediction",
          "Settings for training the scale",
          "Measured time and estimated cost",
          "Observed gap in one run",
          "The role of assumptions about the task",
          "Exercise 7. A paired difference",
          "Solution 7. Effect of label flips",
          "Two species of Iris",
          "A stratified split",
          "Scaling the four measurements",
          "Flower number 79",
          "Four prediction rules",
          "Selection on twenty validation rows",
          "Logistic score of the first flower",
          "Results on the twenty held-out flowers",
          "The row where the models disagree",
          "First term in the regression",
          "Cancellation in the sum",
          "Sensitivity to one entry",
          "The confusion matrix",
          "Classification threshold",
          "The weight of a small test set",
          "Prevalence and precision",
          "The precision–recall curve",
          "Average precision over a ranking",
          "Exercise 8. A change in the ranking",
          "Solution 8. Two identical accuracies",
          "Reading guide",
          "Exercises and solutions",
          "References and further reading"
        ],
        "lezioni": {
          "M21.01": {
            "titolo": "Estimating a Pauli expectation",
            "verifica": [
              "A measurement with outcomes +1 and −1 has mean 0.5. Find the probability of observing +1.",
              "If p is the probability of +1, the mean is p − (1 − p) = 2p − 1. Solving 2p − 1 = 0.5 gives p = 0.75. A single reading has variance 1 − 0.5² = 0.75."
            ]
          },
          "M21.02": {
            "titolo": "Precision of two shifted measurements",
            "verifica": [
              "For a mean of 0.5, how many independent trials bring the standard error strictly below 0.05?",
              "The sample mean has variance 0.75/S. Requiring 0.75/S < 0.0025 gives S > 300. The smallest admissible integer is 301."
            ]
          },
          "M21.03": {
            "titolo": "The probability of reversing the update",
            "verifica": [
              "Estimate the derivative from 297 and 301 positive outcomes in 400 shots at each shift.",
              "Halve the difference between the two sample means. In terms of counts this gives (297 − 301)/400 = −0.01. The estimated direction is opposite to that of the exact derivative, +0.01."
            ]
          },
          "M21.04": {
            "titolo": "Support of the observable",
            "verifica": [
              "With rotation angles π/6 and π/4, differentiate the product of the two Bloch coordinates with respect to the first angle.",
              "The first factor contributes −sin(π/6) = −1/2 and the second contributes cos(π/4) = 1/√2. Their product is −1/(2√2), about −0.354. Measuring the first wire alone would give −0.5."
            ]
          },
          "M21.05": {
            "titolo": "Second moment of a product",
            "verifica": [
              "For six independent angles uniform over a period, find the variance of the first component of the global gradient.",
              "The mean is zero. The squared sine and each of the five squared cosines have mean 1/2. Independence gives (1/2)⁶ = 1/64."
            ]
          },
          "M21.06": {
            "titolo": "Gradient concentration and norm",
            "verifica": [
              "For eight qubits in the independent rotation example, find the expected squared norm of the global gradient.",
              "The squared norm is the sum of eight squares, each with expectation 1/256. Their expectations add to 8/256 = 1/32, regardless of dependence between components."
            ]
          },
          "M21.07": {
            "titolo": "Two contributions to the variance",
            "verifica": [
              "Break down the variance of the estimated derivative for eight qubits and 400 shots per shift.",
              "Initialization contributes 1/256 and measurement contributes (1 − 1/256)/800. The total is about 0.005151. Repeating measurements on a fixed circuit reveals only the variance conditional on that circuit."
            ]
          },
          "M21.08": {
            "titolo": "Distribution of the initial angles",
            "verifica": [
              "What happens in the product model if every angle starts at zero?",
              "Each derivative contains the sine of the angle on the differentiated wire. All these sines vanish at zero, so the gradient vanishes too. A narrow interval of positive width still allows the derivatives to fluctuate."
            ]
          },
          "M21.09": {
            "titolo": "Depth, noise and measurement count",
            "verifica": [
              "For twelve qubits in the product example, find the minimum shots per shift that keep the average measurement variance at or below the initialization variance.",
              "The ratio is 4095/(2S). For this to be at most one, S must be at least 2047.5. We need 2,048 preparations per shift, or 4,096 in total."
            ]
          },
          "M21.10": {
            "titolo": "Fidelity from an inverse circuit",
            "verifica": [
              "On each of four independent wires the angles differ by π/2. Find the return probability.",
              "Each wire returns with probability cos²(π/4) = 1/2. All four must succeed, giving probability 1/16."
            ]
          },
          "M21.11": {
            "titolo": "Zero counts and the Gram matrix",
            "verifica": [
              "How many distinct off-diagonal pairs must be estimated for 240 inputs?",
              "Symmetry lets us keep one ordering per pair. There are 240 × 239 / 2 = 28,680 pairs. At 400 trials each, we would need 11,472,000 preparations."
            ]
          },
          "M21.12": {
            "titolo": "Estimating fidelity on a sample of pairs",
            "verifica": [
              "For the first sampled pair, we observe 344 returns in 400 trials. Find the deviation from the exact fidelity of about 0.875743.",
              "The estimate is 344/400 = 0.86 and the signed error is about −0.015743. Across the 256 sampled pairs, the simulation used 102,400 trials."
            ]
          },
          "M21.13": {
            "titolo": "Risk of the selected rule",
            "verifica": [
              "A rule makes 8 mistakes on an independent test set of 80 examples. What does 8/80 estimate?",
              "For classification loss, 8/80 = 0.1 estimates the risk of the previously selected rule. Choosing the rule with the fewest mistakes on this same test set would bias the estimate for the winner."
            ]
          },
          "M21.14": {
            "titolo": "Model selection and the uniform bound",
            "verifica": [
              "Where does the number of candidates enter when we check ten fixed rules simultaneously on 80 validation examples?",
              "We add ten probability bounds. Setting 20 exp(−160u²) = 0.05 gives u = √(log(400)/160), about 0.1935. The rules may make mistakes on the same examples."
            ]
          },
          "M21.15": {
            "titolo": "Gate reuse and distance from initialization",
            "verifica": [
              "For four gates used once each, how does the scaling term change when the sample grows from 240 to 960 examples?",
              "The sample size appears under a square root in the denominator. The term drops from about 0.152 to 0.076. A risk bound also requires the constants, confidence level and empirical loss."
            ]
          },
          "M21.16": {
            "titolo": "The three subsets of each sample",
            "verifica": [
              "How is row 321 used in the first replicate?",
              "The first 240 rows train the model and the next 80 serve for validation. Row 321 starts the test set. Its outcome enters the evaluation once the choices have been fixed."
            ]
          },
          "M21.17": {
            "titolo": "From regression to a variational circuit",
            "verifica": [
              "Why is the product of the coordinates informative on the square?",
              "Its sign changes on crossing either axis. Including this feature in logistic regression supplies the geometry of the clean rule even before we fit the coefficient."
            ]
          },
          "M21.18": {
            "titolo": "Two equivalent parity readouts",
            "verifica": [
              "How can reading just one qubit after a CNOT give the same score?",
              "The target holds the sum modulo two of the input bits. Its Pauli sign is +1 if they agreed and −1 otherwise. Its expectation equals that of the product of the two signs before the CNOT."
            ]
          },
          "M21.19": {
            "titolo": "Decisions and score scale",
            "verifica": [
              "On the 1,600 noisy examples, how many errors do the circuits make compared with product regression?",
              "Each circuit gets 1,459 cases right, leaving 1,600 − 1,459 = 141 errors. Product regression makes the same number of errors, although its score loss differs."
            ]
          },
          "M21.20": {
            "titolo": "An interval for paired differences",
            "verifica": [
              "Why does the Student t interval use 19 degrees of freedom?",
              "In each of 20 replicates we subtract accuracies measured on the same 80 points. Estimating the mean of the 20 differences leaves 19 degrees of freedom. The interval is approximate for these discrete differences."
            ]
          },
          "M21.21": {
            "titolo": "Calibration and prediction cost",
            "verifica": [
              "In the second probability bin the mean prediction is 0.30504. Compare it with the 24 positive labels among 239 examples.",
              "The observed frequency is 24/239, about 0.10042. The mean prediction exceeds it by about 0.20462. The bin has weight 239/1600 in the mean absolute gap."
            ]
          },
          "M21.22": {
            "titolo": "The four Iris measurements",
            "verifica": [
              "How do we standardize the sepal length of flower 79?",
              "Subtract the training mean of 6.205 cm from 6 cm and divide by the training standard deviation of 0.65280 cm. The result is about −0.314, with no units. Both reference values come from the 60 training flowers."
            ]
          },
          "M21.23": {
            "titolo": "Individual contributions to the flower score",
            "verifica": [
              "For flower 101, how can the first kernel contribution be about +2.69 while the final score is negative?",
              "The first term is one of sixty. Positive terms total about 945.21944 and negative terms total about −945.49372. Adding the unrounded terms gives about −0.27429."
            ]
          },
          "M21.24": {
            "titolo": "Threshold, precision and recall",
            "verifica": [
              "At threshold zero, find the kernel’s precision and recall for virginica.",
              "Nine virginica flowers exceed the threshold and one falls below it. No versicolor exceeds it. Precision is 9/9 = 1 and recall is 9/10 = 0.9. A threshold chosen from these results should be tested on new flowers."
            ]
          }
        }
      },
      "pagine": 120,
      "edizione": "Ars Computandi Quantica",
      "lezioni": [
        {
          "id": "M21.01",
          "titolo": "La stima di una media di Pauli",
          "da": 1,
          "a": 5,
          "letture": [
            "pauli"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "M. Schuld et al.",
            "url": "https://arxiv.org/abs/1811.11184"
          }
        },
        {
          "id": "M21.02",
          "titolo": "La precisione delle due letture traslate",
          "da": 6,
          "a": 9,
          "letture": [
            "ev"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "M. Schuld et al.",
            "url": "https://arxiv.org/abs/1811.11184"
          }
        },
        {
          "id": "M21.03",
          "titolo": "La probabilità di invertire il passo",
          "da": 10,
          "a": 15,
          "letture": [
            "meas"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "M. Schuld et al.",
            "url": "https://arxiv.org/abs/1811.11184"
          }
        },
        {
          "id": "M21.04",
          "titolo": "Il supporto dell’osservabile",
          "da": 16,
          "a": 19,
          "letture": [
            "rot"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "M. Cerezo et al.",
            "url": "https://arxiv.org/abs/2001.00550"
          }
        },
        {
          "id": "M21.05",
          "titolo": "Il secondo momento di un prodotto",
          "da": 20,
          "a": 22,
          "letture": [
            "ev"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "M. Cerezo et al.",
            "url": "https://arxiv.org/abs/2001.00550"
          }
        },
        {
          "id": "M21.06",
          "titolo": "La concentrazione e la norma del gradiente",
          "da": 23,
          "a": 27,
          "letture": [
            "tensor"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "J. R. McClean et al.",
            "url": "https://arxiv.org/abs/1803.11173"
          }
        },
        {
          "id": "M21.07",
          "titolo": "Le due componenti della varianza",
          "da": 28,
          "a": 30,
          "letture": [
            "meas"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "M. Cerezo et al.",
            "url": "https://arxiv.org/abs/2001.00550"
          }
        },
        {
          "id": "M21.08",
          "titolo": "La distribuzione degli angoli iniziali",
          "da": 31,
          "a": 34,
          "letture": [
            "rot"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "J. R. McClean et al.",
            "url": "https://arxiv.org/abs/1803.11173"
          }
        },
        {
          "id": "M21.09",
          "titolo": "Profondità, rumore e numero di misure",
          "da": 35,
          "a": 39,
          "letture": [
            "ctrl"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "S. Wang et al.",
            "url": "https://arxiv.org/abs/2007.14384"
          }
        },
        {
          "id": "M21.10",
          "titolo": "La fedeltà nel circuito inverso",
          "da": 40,
          "a": 44,
          "letture": [
            "inner"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "S. Thanasilp et al.",
            "url": "https://arxiv.org/abs/2208.11060"
          }
        },
        {
          "id": "M21.11",
          "titolo": "I conteggi nulli e la matrice di Gram",
          "da": 45,
          "a": 48,
          "letture": [
            "meas"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "S. Thanasilp et al.",
            "url": "https://arxiv.org/abs/2208.11060"
          }
        },
        {
          "id": "M21.12",
          "titolo": "La stima su un campione di coppie",
          "da": 49,
          "a": 54,
          "letture": [
            "ev"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "S. Thanasilp et al.",
            "url": "https://arxiv.org/abs/2208.11060"
          }
        },
        {
          "id": "M21.13",
          "titolo": "Il rischio della regola selezionata",
          "da": 55,
          "a": 57,
          "letture": [
            "ev"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "W. Hoeffding",
            "url": "https://doi.org/10.1080/01621459.1963.10500830"
          }
        },
        {
          "id": "M21.14",
          "titolo": "La selezione fra candidati e il limite uniforme",
          "da": 58,
          "a": 61,
          "letture": [],
          "approfondimenti": [],
          "fonte": {
            "autori": "W. Hoeffding",
            "url": "https://doi.org/10.1080/01621459.1963.10500830"
          }
        },
        {
          "id": "M21.15",
          "titolo": "Il riuso delle porte e la distanza iniziale",
          "da": 62,
          "a": 66,
          "letture": [
            "ev"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "M. C. Caro et al.",
            "url": "https://arxiv.org/abs/2111.05292"
          }
        },
        {
          "id": "M21.16",
          "titolo": "Le tre parti di ogni campione",
          "da": 67,
          "a": 69,
          "letture": [],
          "approfondimenti": [],
          "fonte": {
            "autori": "W. Hoeffding",
            "url": "https://doi.org/10.1080/01621459.1963.10500830"
          }
        },
        {
          "id": "M21.17",
          "titolo": "Dalla regressione al circuito variazionale",
          "da": 70,
          "a": 73,
          "letture": [
            "rot"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "scikit-learn",
            "url": "https://scikit-learn.org/stable/modules/generated/sklearn.svm.SVC.html"
          }
        },
        {
          "id": "M21.18",
          "titolo": "Due letture equivalenti della parità",
          "da": 74,
          "a": 78,
          "letture": [
            "ctrl"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "M. Schuld et al.",
            "url": "https://arxiv.org/abs/1811.11184"
          }
        },
        {
          "id": "M21.19",
          "titolo": "Le decisioni e la scala dei punteggi",
          "da": 79,
          "a": 83,
          "letture": [],
          "approfondimenti": [],
          "fonte": {
            "autori": "scikit-learn",
            "url": "https://scikit-learn.org/stable/modules/generated/sklearn.svm.SVC.html"
          }
        },
        {
          "id": "M21.20",
          "titolo": "L’intervallo sulle differenze appaiate",
          "da": 84,
          "a": 88,
          "letture": [],
          "approfondimenti": [],
          "fonte": {
            "autori": "NIST",
            "url": "https://www.itl.nist.gov/div898/handbook/eda/section3/eda352.htm"
          }
        },
        {
          "id": "M21.21",
          "titolo": "Calibrazione e costo delle previsioni",
          "da": 89,
          "a": 97,
          "letture": [
            "meas"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "scikit-learn",
            "url": "https://scikit-learn.org/stable/modules/calibration.html"
          }
        },
        {
          "id": "M21.22",
          "titolo": "Le quattro misure di Iris",
          "da": 98,
          "a": 103,
          "letture": [],
          "approfondimenti": [],
          "fonte": {
            "autori": "R. A. Fisher, UCI",
            "url": "https://archive.ics.uci.edu/dataset/53/iris"
          }
        },
        {
          "id": "M21.23",
          "titolo": "Il contributo dei singoli fiori al punteggio",
          "da": 104,
          "a": 109,
          "letture": [
            "inner"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "R. A. Fisher, UCI",
            "url": "https://archive.ics.uci.edu/dataset/53/iris"
          }
        },
        {
          "id": "M21.24",
          "titolo": "La soglia, la precisione e il richiamo",
          "da": 110,
          "a": 120,
          "letture": [],
          "approfondimenti": [],
          "fonte": {
            "autori": "scikit-learn",
            "url": "https://scikit-learn.org/stable/modules/generated/sklearn.metrics.average_precision_score.html"
          }
        }
      ],
      "titoli": [
        "Addestrabilità e generalizzazione",
        "La pendenza e la precisione della misura",
        "Indice del modulo",
        "Il segno di una misura",
        "L’errore standard della media",
        "Il costo di dimezzare l’incertezza",
        "La differenza fra due letture",
        "Due medie uguali",
        "Un punto vicino alla diagonale",
        "Il segno ricavato dai conteggi",
        "La probabilità di sbagliare verso",
        "Il bilancio di una misura",
        "Tre esperimenti da tenere distinti",
        "Esercizio 1. Due serie di lunghezze diverse",
        "Soluzione 1. La ripartizione ottima",
        "Una famiglia di circuiti di taglia crescente",
        "Due osservabili sullo stesso stato",
        "Il contributo degli altri fili",
        "La media sulle inizializzazioni",
        "Il secondo momento di una quota",
        "La varianza della derivata globale",
        "La concentrazione intorno allo zero",
        "Il significato di barren plateau",
        "La media di costi locali",
        "I circuiti casuali e i momenti di Haar",
        "Esercizio 2. La norma del gradiente",
        "Soluzione 2. La somma dei quadrati",
        "La dispersione fra circuiti e fra misure",
        "La varianza residua delle letture",
        "Una prova con otto qubit",
        "La simulazione delle inizializzazioni",
        "Il confronto con la formula esatta",
        "La scelta dell’intervallo iniziale",
        "Una larghezza che dipende dalla taglia",
        "La regione che influenza una misura",
        "Le ipotesi sulla profondità",
        "L’attenuazione dovuta al rumore",
        "Esercizio 3. La dispersione nascosta",
        "Soluzione 3. Le prove per ogni traslazione",
        "Il ritorno allo stato iniziale",
        "La fedeltà come prodotto",
        "La statistica delle coppie casuali",
        "La concentrazione delle fedeltà",
        "La dispersione relativa",
        "La probabilità di non osservare ritorni",
        "La distinzione fra due coppie",
        "La matrice di Gram di un campione",
        "Lo stesso kernel su dati limitati",
        "Un sottoinsieme dichiarato di coppie",
        "Il calcolo della prima fedeltà",
        "L’errore sulle altre coppie",
        "Le valutazioni sui nuovi ingressi",
        "Esercizio 4. Almeno un ritorno",
        "Soluzione 4. Una coppia fissa e una casuale",
        "Il rischio su esempi nuovi",
        "Una regola fissata prima della prova",
        "La regola scelta dopo aver visto i dati",
        "Un limite per perdite comprese fra zero e uno",
        "La selezione fra dieci candidati",
        "Le famiglie continue di circuiti",
        "La perdita come valore atteso",
        "Il numero di porte addestrabili",
        "Il riuso delle porte",
        "La distanza dal circuito iniziale",
        "Esercizio 5. Quattro porte e due variazioni piccole",
        "Soluzione 5. Il minimo fra i cinque termini",
        "Il campione del quadrato",
        "Le etichette pulite e quelle alterate",
        "La separazione dei dati",
        "Le due regressioni logistiche",
        "La macchina a vettori di supporto",
        "La regressione con kernel di fedeltà",
        "La scala addestrabile del circuito",
        "La prova con e senza CNOT",
        "Le scelte per la prima replica rumorosa",
        "Il primo punto di prova",
        "Esercizio 6. Una decisione e tre perdite",
        "Soluzione 6. Gli scarti per la classe negativa",
        "Le ottanta decisioni della prima prova",
        "La prova senza inversioni",
        "La prova con etichette rumorose",
        "Il confronto dei punteggi",
        "Il controllo dell’identità fra i circuiti",
        "La differenza fra due metodi sulla stessa replica",
        "La variabilità delle differenze",
        "L’intervallo sulla differenza media",
        "Il confronto con le altre famiglie",
        "La probabilità e il punteggio di Brier",
        "La frequenza osservata a parità di previsione",
        "Un riassunto degli scarti di calibrazione",
        "Il costo di una previsione",
        "Le configurazioni per addestrare la scala",
        "Il tempo misurato e il costo stimato",
        "Il divario osservato su una replica",
        "Il peso delle ipotesi sul problema",
        "Esercizio 7. Una differenza appaiata",
        "Soluzione 7. L’effetto delle inversioni",
        "Due specie di Iris",
        "La suddivisione stratificata",
        "La scala delle quattro misure",
        "Il fiore numero 79",
        "Le quattro regole di previsione",
        "La scelta sulle venti righe di validazione",
        "Il punteggio logistico del primo fiore",
        "Il risultato sui venti fiori accantonati",
        "La riga in cui i modelli divergono",
        "Il primo termine della regressione",
        "La cancellazione nella somma",
        "La sensibilità a un singolo elemento",
        "La matrice di confusione",
        "La soglia di classificazione",
        "Il peso di un test piccolo",
        "La prevalenza e la precisione",
        "La curva precisione e richiamo",
        "La precisione media lungo l’ordinamento",
        "Esercizio 8. Un’inversione nell’ordinamento",
        "Soluzione 8. Due accuratezze identiche",
        "Guida alla lettura",
        "Esercizi e soluzioni",
        "Fonti e approfondimenti"
      ],
      "capitoli": [
        {
          "inizio": 2,
          "titolo": "La pendenza e la precisione della misura",
          "codice": "01"
        },
        {
          "inizio": 16,
          "titolo": "Una famiglia di circuiti di taglia crescente",
          "codice": "02"
        },
        {
          "inizio": 28,
          "titolo": "La dispersione fra circuiti e fra misure",
          "codice": "03"
        },
        {
          "inizio": 40,
          "titolo": "Il ritorno allo stato iniziale",
          "codice": "04"
        },
        {
          "inizio": 55,
          "titolo": "Il rischio su esempi nuovi",
          "codice": "05"
        },
        {
          "inizio": 67,
          "titolo": "Il campione del quadrato",
          "codice": "06"
        },
        {
          "inizio": 79,
          "titolo": "Le ottanta decisioni della prima prova",
          "codice": "07"
        },
        {
          "inizio": 98,
          "titolo": "Due specie di Iris",
          "codice": "08"
        }
      ],
      "parti": [
        {
          "inizio": 1,
          "titolo": "La precisione delle misure",
          "codice": "01",
          "etichetta": "CAPITOLO 01"
        },
        {
          "inizio": 16,
          "titolo": "La concentrazione dei gradienti",
          "codice": "02",
          "etichetta": "CAPITOLO 02"
        },
        {
          "inizio": 28,
          "titolo": "La variabilità delle stime",
          "codice": "03",
          "etichetta": "CAPITOLO 03"
        },
        {
          "inizio": 40,
          "titolo": "La concentrazione dei kernel",
          "codice": "04",
          "etichetta": "CAPITOLO 04"
        },
        {
          "inizio": 55,
          "titolo": "Il rischio su dati nuovi",
          "codice": "05",
          "etichetta": "CAPITOLO 05"
        },
        {
          "inizio": 67,
          "titolo": "Il confronto sul quadrato",
          "codice": "06",
          "etichetta": "CAPITOLO 06"
        },
        {
          "inizio": 79,
          "titolo": "Le differenze fra modelli",
          "codice": "07",
          "etichetta": "CAPITOLO 07"
        },
        {
          "inizio": 98,
          "titolo": "La prova su Iris",
          "codice": "08",
          "etichetta": "CAPITOLO 08"
        }
      ],
      "titoloIndice": "Indice degli otto capitoli",
      "ultimaVoce": "Fonti e approfondimenti",
      "qml": {
        "it": "Manteniamo gli stessi punti di prova per sei modelli, così da confrontare le decisioni una per una. Nello studio su Iris seguiamo il contributo di ciascun fiore alla previsione errata e valutiamo l’effetto della soglia.",
        "en": "With 400 measurements per setting, the derivative of 0.01 from Module 20 has a standard error of about 0.03062. To separate measurement uncertainty from variation in the data, we compare six models on the same points in the square and examine how the threshold affects errors on individual Iris flowers.",
        "esperimenti": [
          {
            "id": "M21.07",
            "it": "Varianza del gradiente",
            "en": "Gradient variance"
          },
          {
            "id": "M21.24",
            "it": "Soglia su Iris",
            "en": "Iris threshold"
          }
        ],
        "esercizi": [
          {
            "pagina": 14,
            "en": "Exercise 1. Unequal batch sizes"
          },
          {
            "pagina": 26,
            "en": "Exercise 2. The gradient norm"
          },
          {
            "pagina": 38,
            "en": "Exercise 3. Hidden dispersion"
          },
          {
            "pagina": 53,
            "en": "Exercise 4. At least one return"
          },
          {
            "pagina": 65,
            "en": "Exercise 5. Four gates and two small changes"
          },
          {
            "pagina": 77,
            "en": "Exercise 6. One decision and three losses"
          },
          {
            "pagina": 96,
            "en": "Exercise 7. A paired difference"
          },
          {
            "pagina": 116,
            "en": "Exercise 8. A change in the ranking"
          }
        ]
      }
    },
    {
      "numero": 22,
      "titolo": "Modelli generativi quantistici",
      "introduzione": "Nelle mille coppie osservate i bit concordano 900 volte, sebbene ciascuna colonna contenga 500 zeri e 500 uni. Un circuito e un modello termico riproducono la dipendenza fra le colonne. La scelta della base di misura permette poi di distinguere uno stato puro da una miscela con la stessa diagonale.",
      "pdf": "Slide/Modulo_22/Modulo_22.pdf",
      "inglese": {
        "titolo": "Quantum generative models",
        "pdf": "Slide/Modulo_22/Modulo_22_en.pdf",
        "parti": [
          "Bit-pair frequencies",
          "The Born generator",
          "Likelihood",
          "Comparing distributions",
          "Sampling",
          "Thermal models",
          "The transverse field",
          "Discrimination"
        ],
        "titoli": [
          "Quantum generative models",
          "The distribution of bit pairs",
          "Module contents",
          "From counts to an empirical distribution",
          "Individual bit frequencies",
          "Conditional frequencies",
          "An independent generator",
          "Total variation distance",
          "An event that separates the distributions",
          "Parity as an observable",
          "The flip probability",
          "A family of distributions",
          "Distance along the segment",
          "Exercise 1. Unequal frequencies of the matching pairs",
          "Solution 1. Information lost by pooling",
          "A two-qubit Born machine",
          "Rotation on the second wire",
          "The four amplitudes before the controlled gate",
          "The CNOT on each branch",
          "The readout distribution",
          "An angle that fits the data",
          "The reduced state of the first wire",
          "Entanglement in the prepared state",
          "A phase hidden in the computational basis",
          "Reading the product of two X operators",
          "Exercise 2. The inverse circuit",
          "Solution 2. Return probability",
          "Sample likelihood",
          "Logarithmic loss",
          "The interior minimum",
          "Loss as a coding cost",
          "Kullback–Leibler divergence",
          "The order of the distributions",
          "Uncertainty in the fitted parameter",
          "Sensitivity of the angle",
          "An event missing from the sample",
          "Loss on new pairs",
          "Exercise 3. Curvature at the minimum",
          "Solution 3. Curvature in radians",
          "Comparing implicit generators",
          "The largest difference between means",
          "A kernel for comparing strings",
          "The equality kernel",
          "Collisions between draws",
          "A kernel insensitive to correlation",
          "Weighting by Hamming distance",
          "The parity direction",
          "Loss of the Born machine",
          "Differentiation with respect to the angle",
          "The two circuit shifts",
          "The derivative for a general kernel",
          "Descent from the independent model",
          "Exercise 4. A step with three sets of shots",
          "Solution 4. A step from counts",
          "Frequencies in a simulation",
          "Residual discrepancy at the optimum",
          "Bias of the plug-in estimate",
          "Pairs of distinct indices",
          "An unbiased estimate in small samples",
          "Twenty thousand repetitions",
          "Variability of the gradient estimate",
          "The cost of repeating a step",
          "Strings absent from a sample",
          "Growth of the string space",
          "Exercise 5. The first occurrence",
          "Solution 5. Minimum number of draws",
          "The equilibrium distribution of two spins",
          "The partition function",
          "Choosing the interaction",
          "The role of temperature",
          "Correlation as a derivative",
          "Updating the interaction",
          "Mapping angles to interactions",
          "A hidden spin between two visible spins",
          "Summing over hidden configurations",
          "Effective interaction between visible spins",
          "Exercise 6. Predicting the hidden spin",
          "Solution 6. Four conditional probabilities",
          "A transverse field on one qubit",
          "Squaring the Hamiltonian",
          "Even and odd powers",
          "The state in the Bloch plane",
          "Two measurement statistics",
          "A second preparation with the same diagonal",
          "A transverse field on a spin pair",
          "The visible distribution with a field",
          "Probabilities in a quantum Boltzmann machine",
          "Differentiating a matrix exponential",
          "The integral formula",
          "Simplification under the trace",
          "A projector between the exponentials",
          "Response to the longitudinal field",
          "Comparison with Pauli variance",
          "Gradient of the visible loss",
          "The cost of a thermal evaluation",
          "Exercise 7. Response in a purely transverse field",
          "Solution 7. Zero mean with a finite response",
          "Identifying the source",
          "Success of the optimal discriminator",
          "Total variation and success",
          "Task difficulty during learning",
          "The generator and discriminator game",
          "Optimal probability of authenticity",
          "A discriminator with two responses",
          "The value of the game",
          "Jensen–Shannon divergence",
          "An update with a fixed discriminator",
          "Loss of sample diversity",
          "The constraint imposed by the measurement basis",
          "The distribution of two X readouts",
          "Comparison with the diagonal mixture",
          "The single-copy Helstrom bound",
          "Symmetries of the difference matrix",
          "The spectrum and the optimal decision",
          "Direction of the optimal projector",
          "Exercise 8. The limit without flips",
          "Solution 8. From a single copy to many",
          "Reading guide",
          "Exercises and solutions",
          "References and further reading"
        ],
        "lezioni": {
          "M22.01": {
            "titolo": "Joint and marginal frequencies",
            "verifica": [
              "In a thousand pairs we observe 00 on 450 occasions and 01 on 50. Find the frequency of zero on the first wire.",
              "These counts include every pair starting with zero. They add to 500, giving a frequency of 500/1000 = 0.5."
            ]
          },
          "M22.02": {
            "titolo": "Dependence and total variation",
            "verifica": [
              "Find an event that maximizes the probability gap between the data and the independent generator.",
              "Agreement combines both positive differences. Its probability is 0.90 in the data and 0.50 under independence. The gap of 0.40 equals the total variation distance."
            ]
          },
          "M22.03": {
            "titolo": "A family of random bit flips",
            "verifica": [
              "If the second bit differs from the first with probability 0.25, find the expected product of the signs.",
              "The signs agree with probability 0.75 and disagree with probability 0.25. Their mean product is 0.75 − 0.25 = 0.50. The four strings have probabilities 0.375, 0.125, 0.125 and 0.375."
            ]
          },
          "M22.04": {
            "titolo": "State preparation and control",
            "verifica": [
              "How does the CNOT transform the four input amplitudes?",
              "In the order 00, 01, 10, 11, the first two stay in place and the last two swap. The vector changes from (c, s, c, s)/√2 to (c, s, s, c)/√2."
            ]
          },
          "M22.05": {
            "titolo": "The Born rule and the reduced state",
            "verifica": [
              "Find the angle that gives a disagreement probability of 0.10.",
              "For angles between zero and π, the sine of the half-angle must equal √0.10. The angle is about 0.64350 radians. Each of the two unequal strings has probability 0.05."
            ]
          },
          "M22.06": {
            "titolo": "Phases and inverse readout",
            "verifica": [
              "Why does the inverse circuit return the mixture to 00 only 41% of the time?",
              "The probability of starting from x is P(x) and the conditional probability of returning from x is also P(x). Averaging gives the sum of squares, 2 × 0.45² + 2 × 0.05² = 0.41."
            ]
          },
          "M22.07": {
            "titolo": "Maximizing the likelihood",
            "verifica": [
              "Why is the disagreement count sufficient to estimate q in this family?",
              "The sequence probability contains q raised to the number of disagreements and 1 − q raised to the number of agreements. All other factors are constant in q. The interior maximum is at q = 100/1000 = 0.10."
            ]
          },
          "M22.08": {
            "titolo": "Entropy and the cost of ignoring dependence",
            "verifica": [
              "What is the extra cost of using a uniform code for examples drawn from the data distribution?",
              "The uniform loss is ln 4, about 1.38629 nats. Subtracting the entropy of 1.01823 nats leaves about 0.36806 nats per pair."
            ]
          },
          "M22.09": {
            "titolo": "Angle uncertainty and independent testing",
            "verifica": [
              "With ten observations and flip probability 0.10, find the probability that the maximum likelihood estimate is zero.",
              "Every pair must agree. By independence the probability is 0.9 to the tenth power, about 0.34868. A zero estimate is quite possible even when flips occur in the population."
            ]
          },
          "M22.10": {
            "titolo": "Feature means",
            "verifica": [
              "Which projection direction recovers the MMD from the two means?",
              "For distinct means, normalize their difference vector. Its inner product with this unit vector reaches the norm of the difference. If the means coincide, every direction gives zero."
            ]
          },
          "M22.11": {
            "titolo": "Collisions and kernel choice",
            "verifica": [
              "Compute the squared MMD between the data and the uniform model with the equality kernel.",
              "The within-distribution collision probabilities are 0.41 and 0.25. The cross-distribution probability is 0.25. Combining them gives 0.41 + 0.25 − 2 × 0.25 = 0.16."
            ]
          },
          "M22.12": {
            "titolo": "Descent with shifted probabilities",
            "verifica": [
              "Why does half the difference of the shifted losses fail to give the derivative at π/3?",
              "Squaring introduces a second frequency. Shift the probabilities and multiply their half-difference by 2(q − 0.1). This gives about 0.12990. Shifting the loss directly would give 0.34641."
            ]
          },
          "M22.13": {
            "titolo": "Bias in finite histograms",
            "verifica": [
              "At the optimum, find the expected plug-in estimate of squared MMD with 400 preparations.",
              "The target stays fixed. The frequency variances add to (1 − 0.41)/400 = 0.001475, even though the exact discrepancy vanishes."
            ]
          },
          "M22.14": {
            "titolo": "Collisions between distinct sample indices",
            "verifica": [
              "With four readings, how many ordered pairs of distinct indices enter the corrected estimator?",
              "There are four choices for the first reading and three for the second, giving twelve pairs. The indices must differ even when the observed strings coincide."
            ]
          },
          "M22.15": {
            "titolo": "Gradient costs and rare events",
            "verifica": [
              "How many independent trials give at least a 0.95 chance of seeing a string of probability 0.05 at least once?",
              "The probability of missing it is 0.95 raised to the number of trials. Success is about 0.94895 at 58 trials and 0.95151 at 59. The minimum is 59."
            ]
          },
          "M22.16": {
            "titolo": "Energy levels and Gibbs weights",
            "verifica": [
              "Find βJ when the weight of 00 is nine times that of 01.",
              "The ratio is exp(2βJ). Taking logarithms gives βJ = ln(9)/2 = ln 3. The frequencies identify the product of the parameters."
            ]
          },
          "M22.17": {
            "titolo": "Correlation and interaction estimation",
            "verifica": [
              "Compute the first update of u from zero with step size 0.5.",
              "The derivative tanh(u) − 0.8 is −0.8 at zero. Subtracting half the derivative gives u = 0.4 and raises the predicted correlation to about 0.37995."
            ]
          },
          "M22.18": {
            "titolo": "Marginalizing the hidden spin",
            "verifica": [
              "Why are the two values of the hidden spin equally likely for a mismatched pair?",
              "The visible signs sum to zero. Both exponents vanish, leaving weights one and one. Normalization gives probability 1/2 for each value."
            ]
          },
          "M22.19": {
            "titolo": "The thermal state of one qubit",
            "verifica": [
              "At β = 1, find the probability of zero for a field with coefficients 0.8 along Z and 0.6 along X.",
              "The field has unit norm. The expectation of Z is 0.8 tanh(1), about 0.60928. The probability of zero is (1 + 0.60928)/2, about 0.80464."
            ]
          },
          "M22.20": {
            "titolo": "The transverse field and the visible distribution",
            "verifica": [
              "Can models with identical diagonals give different expectations of X?",
              "Yes. The transverse-field model has two off-diagonal entries of about 0.22848 each. They add to about 0.45696. Both entries vanish for the diagonal model."
            ]
          },
          "M22.21": {
            "titolo": "Gradient of a noncommuting model",
            "verifica": [
              "Why does the trace simplify differentiation of the partition function?",
              "Cyclicity brings the two exponentials of the same matrix together. Their product is independent of the integration variable. A projector may separate them in the numerator of a visible probability."
            ]
          },
          "M22.22": {
            "titolo": "Choosing between two sources",
            "verifica": [
              "For equally likely sources at total variation distance 0.40, find the best success probability.",
              "The optimum is (1 + 0.40)/2 = 0.70. Choose the data source when the bits agree and the independent model when they differ."
            ]
          },
          "M22.23": {
            "titolo": "Adversarial training and sample diversity",
            "verifica": [
              "Against a uniform generator, what probability does the optimal discriminator assign to 01 coming from the real data?",
              "The string has probability 0.05 in the data and 0.25 in the generator. With equal priors the posterior probability is 0.05/(0.05 + 0.25) = 1/6."
            ]
          },
          "M22.24": {
            "titolo": "The optimal single-copy measurement",
            "verifica": [
              "At q = 0.1, why should two minus outcomes in the X basis lead us to choose the mixture?",
              "The probability of −− is 0.20 for the pure state and 0.25 for the mixture. With equal priors we choose the latter. Keeping both signs gives success probability 0.775, compared with 0.75 from parity alone."
            ]
          }
        }
      },
      "pagine": 120,
      "edizione": "Ars Computandi Quantica",
      "lezioni": [
        {
          "id": "M22.01",
          "titolo": "Le frequenze congiunte e marginali",
          "da": 1,
          "a": 5,
          "letture": [
            "meas"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "J.-G. Liu, L. Wang",
            "url": "https://arxiv.org/abs/1804.04168"
          }
        },
        {
          "id": "M22.02",
          "titolo": "La dipendenza e la variazione totale",
          "da": 6,
          "a": 9,
          "letture": [
            "ev"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "J.-G. Liu, L. Wang",
            "url": "https://arxiv.org/abs/1804.04168"
          }
        },
        {
          "id": "M22.03",
          "titolo": "La famiglia delle inversioni casuali",
          "da": 10,
          "a": 15,
          "letture": [
            "pauli"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "J.-G. Liu, L. Wang",
            "url": "https://arxiv.org/abs/1804.04168"
          }
        },
        {
          "id": "M22.04",
          "titolo": "La preparazione e il controllo",
          "da": 16,
          "a": 19,
          "letture": [
            "ctrl"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "J.-G. Liu, L. Wang",
            "url": "https://arxiv.org/abs/1804.04168"
          }
        },
        {
          "id": "M22.05",
          "titolo": "La legge di Born e lo stato ridotto",
          "da": 20,
          "a": 23,
          "letture": [
            "tensor"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "J.-G. Liu, L. Wang",
            "url": "https://arxiv.org/abs/1804.04168"
          }
        },
        {
          "id": "M22.06",
          "titolo": "Le fasi e la misura inversa",
          "da": 24,
          "a": 27,
          "letture": [
            "inner"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "S. M. Barnett, S. Croke",
            "url": "https://arxiv.org/abs/0810.1970"
          }
        },
        {
          "id": "M22.07",
          "titolo": "Il massimo della verosimiglianza",
          "da": 28,
          "a": 30,
          "letture": [
            "ev"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "J.-G. Liu, L. Wang",
            "url": "https://arxiv.org/abs/1804.04168"
          }
        },
        {
          "id": "M22.08",
          "titolo": "L’entropia e il costo della dipendenza ignorata",
          "da": 31,
          "a": 34,
          "letture": [],
          "approfondimenti": [],
          "fonte": {
            "autori": "J.-G. Liu, L. Wang",
            "url": "https://arxiv.org/abs/1804.04168"
          }
        },
        {
          "id": "M22.09",
          "titolo": "L’incertezza dell’angolo e la prova indipendente",
          "da": 35,
          "a": 39,
          "letture": [
            "meas"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "M. De Corato, D. Bruschi",
            "url": "https://marzione00.github.io/Ars_Computandi_Quantica_Lectiones/#modulo/21"
          }
        },
        {
          "id": "M22.10",
          "titolo": "Le medie delle caratteristiche",
          "da": 40,
          "a": 42,
          "letture": [
            "inner"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "A. Gretton et al.",
            "url": "https://jmlr.org/papers/v13/gretton12a.html"
          }
        },
        {
          "id": "M22.11",
          "titolo": "Le collisioni e la scelta del kernel",
          "da": 43,
          "a": 47,
          "letture": [
            "mat"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "A. Gretton et al.",
            "url": "https://jmlr.org/papers/v13/gretton12a.html"
          }
        },
        {
          "id": "M22.12",
          "titolo": "La discesa con probabilità traslate",
          "da": 48,
          "a": 54,
          "letture": [
            "rot"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "M. Schuld et al.",
            "url": "https://arxiv.org/abs/1811.11184"
          }
        },
        {
          "id": "M22.13",
          "titolo": "La distorsione degli istogrammi finiti",
          "da": 55,
          "a": 57,
          "letture": [
            "meas"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "A. Gretton et al.",
            "url": "https://jmlr.org/papers/v13/gretton12a.html"
          }
        },
        {
          "id": "M22.14",
          "titolo": "Le collisioni fra indici distinti",
          "da": 58,
          "a": 60,
          "letture": [
            "ev"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "A. Gretton et al.",
            "url": "https://jmlr.org/papers/v13/gretton12a.html"
          }
        },
        {
          "id": "M22.15",
          "titolo": "Il costo dei gradienti e degli eventi rari",
          "da": 61,
          "a": 66,
          "letture": [
            "ev"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "M. De Corato, D. Bruschi",
            "url": "https://marzione00.github.io/Ars_Computandi_Quantica_Lectiones/#modulo/21"
          }
        },
        {
          "id": "M22.16",
          "titolo": "I livelli di energia e i pesi di Gibbs",
          "da": 67,
          "a": 70,
          "letture": [
            "pauli"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "M. H. Amin et al.",
            "url": "https://arxiv.org/abs/1601.02036"
          }
        },
        {
          "id": "M22.17",
          "titolo": "La correlazione e la stima dell’interazione",
          "da": 71,
          "a": 73,
          "letture": [
            "ev"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "M. H. Amin et al.",
            "url": "https://arxiv.org/abs/1601.02036"
          }
        },
        {
          "id": "M22.18",
          "titolo": "La marginalizzazione dello spin nascosto",
          "da": 74,
          "a": 78,
          "letture": [
            "tensor"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "M. H. Amin et al.",
            "url": "https://arxiv.org/abs/1601.02036"
          }
        },
        {
          "id": "M22.19",
          "titolo": "La matrice termica di un qubit",
          "da": 79,
          "a": 83,
          "letture": [
            "pauli"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "M. H. Amin et al.",
            "url": "https://arxiv.org/abs/1601.02036"
          }
        },
        {
          "id": "M22.20",
          "titolo": "Il campo trasverso e la distribuzione visibile",
          "da": 84,
          "a": 87,
          "letture": [
            "mat"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "M. H. Amin et al.",
            "url": "https://arxiv.org/abs/1601.02036"
          }
        },
        {
          "id": "M22.21",
          "titolo": "Il gradiente di un modello non commutante",
          "da": 88,
          "a": 97,
          "letture": [
            "mat"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "M. H. Amin et al.",
            "url": "https://arxiv.org/abs/1601.02036"
          }
        },
        {
          "id": "M22.22",
          "titolo": "La decisione fra due sorgenti",
          "da": 98,
          "a": 101,
          "letture": [
            "meas"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "S. M. Barnett, S. Croke",
            "url": "https://arxiv.org/abs/0810.1970"
          }
        },
        {
          "id": "M22.23",
          "titolo": "Il gioco avversario e la varietà dei campioni",
          "da": 102,
          "a": 108,
          "letture": [],
          "approfondimenti": [],
          "fonte": {
            "autori": "I. Goodfellow et al.",
            "url": "https://arxiv.org/abs/1406.2661"
          }
        },
        {
          "id": "M22.24",
          "titolo": "La misura ottima su una copia",
          "da": 109,
          "a": 120,
          "letture": [
            "eig"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "S. Lloyd, C. Weedbrook",
            "url": "https://arxiv.org/abs/1804.09139"
          }
        }
      ],
      "titoli": [
        "Modelli generativi quantistici",
        "La distribuzione delle coppie di bit",
        "Indice del modulo",
        "Dai conteggi alla legge empirica",
        "Le frequenze di ciascun bit",
        "Le frequenze condizionate",
        "Il generatore indipendente",
        "La distanza di variazione totale",
        "L’evento che distingue le due leggi",
        "La parità come osservabile",
        "La probabilità di inversione",
        "Una famiglia di distribuzioni",
        "La distanza lungo il segmento",
        "Esercizio 1. Due accordi di frequenza diversa",
        "Soluzione 1. L’informazione persa sommando",
        "Un generatore di Born a due qubit",
        "La rotazione del secondo filo",
        "Le quattro ampiezze prima del controllo",
        "L’azione della CNOT su ciascun ramo",
        "La legge delle letture",
        "L’angolo che riproduce l’archivio",
        "Lo stato ridotto del primo filo",
        "L’entanglement della preparazione",
        "Una fase invisibile nella base di calcolo",
        "La lettura del prodotto di due operatori X",
        "Esercizio 2. Il circuito inverso",
        "Soluzione 2. La probabilità di ritorno",
        "La verosimiglianza del campione",
        "La perdita logaritmica",
        "Il minimo interno",
        "La perdita come costo di una codifica",
        "La divergenza di Kullback e Leibler",
        "L’ordine delle distribuzioni",
        "L’incertezza sul parametro appreso",
        "La sensibilità dell’angolo",
        "L’assenza di un evento nel campione",
        "La perdita su nuove coppie",
        "Esercizio 3. La curvatura al minimo",
        "Soluzione 3. La curvatura in radianti",
        "Il confronto fra generatori impliciti",
        "Il massimo scarto fra medie",
        "Un kernel per confrontare le stringhe",
        "Il kernel di uguaglianza",
        "Le collisioni fra estrazioni",
        "Un kernel insensibile alla correlazione",
        "Il peso della distanza di Hamming",
        "La direzione che misura la parità",
        "La perdita del circuito di Born",
        "La derivata rispetto all’angolo",
        "Le due traslazioni del circuito",
        "La derivata con un kernel generale",
        "La discesa a partire dal modello indipendente",
        "Esercizio 4. Un passo con tre serie di misure",
        "Soluzione 4. Il passo ricavato dai conteggi",
        "Le frequenze di una simulazione",
        "Lo scarto che rimane all’ottimo",
        "La distorsione della stima per sostituzione",
        "Le coppie di indici distinti",
        "Una stima corretta anche in campioni piccoli",
        "Ventimila ripetizioni del campionamento",
        "La dispersione del gradiente stimato",
        "Il costo di ripetere il passo",
        "Le stringhe che non compaiono",
        "La crescita dello spazio delle stringhe",
        "Esercizio 5. La prima occorrenza",
        "Soluzione 5. Il numero minimo di estrazioni",
        "La legge di equilibrio di due spin",
        "La funzione di partizione",
        "La scelta dell’interazione",
        "Il ruolo della temperatura",
        "La correlazione come derivata",
        "L’aggiornamento dell’interazione",
        "La corrispondenza fra angolo e interazione",
        "Uno spin nascosto fra i due visibili",
        "La somma sulle configurazioni nascoste",
        "L’interazione efficace fra i visibili",
        "Esercizio 6. La previsione dello spin nascosto",
        "Soluzione 6. Le quattro probabilità condizionate",
        "Un campo trasverso su un qubit",
        "Il quadrato dell’hamiltoniana",
        "Le potenze pari e dispari",
        "Lo stato nel piano di Bloch",
        "Le due statistiche di misura",
        "Una seconda preparazione con la stessa diagonale",
        "Il campo trasverso nella coppia di spin",
        "La legge visibile in presenza del campo",
        "Le probabilità di una macchina di Boltzmann quantistica",
        "La derivata dell’esponenziale",
        "La formula integrale",
        "La semplificazione nella traccia",
        "Il proiettore fra i due esponenziali",
        "La risposta al campo longitudinale",
        "Il confronto con la varianza di Pauli",
        "Il gradiente della perdita visibile",
        "Il costo di una valutazione termica",
        "Esercizio 7. La risposta nel campo trasverso puro",
        "Soluzione 7. Una media nulla con risposta finita",
        "La decisione sulla sorgente",
        "Il successo del discriminatore ottimo",
        "La variazione totale e il successo",
        "La difficoltà del compito durante l’apprendimento",
        "Il gioco fra generatore e discriminatore",
        "La probabilità ottima di autenticità",
        "Un discriminatore con due risposte",
        "Il valore del gioco",
        "La divergenza di Jensen e Shannon",
        "Un aggiornamento con discriminatore fisso",
        "La perdita di varietà dei campioni",
        "Il limite imposto dalla base di misura",
        "La distribuzione con due letture in base X",
        "Il confronto con la miscela diagonale",
        "Il limite di Helstrom su una copia",
        "Le simmetrie della matrice differenza",
        "Lo spettro e la decisione ottima",
        "La direzione del proiettore ottimo",
        "Esercizio 8. Il limite senza inversioni",
        "Soluzione 8. Il passaggio alle misure su più copie",
        "Guida alla lettura",
        "Esercizi e soluzioni",
        "Fonti e approfondimenti"
      ],
      "capitoli": [
        {
          "inizio": 2,
          "titolo": "La distribuzione delle coppie di bit",
          "codice": "01"
        },
        {
          "inizio": 16,
          "titolo": "Un generatore di Born a due qubit",
          "codice": "02"
        },
        {
          "inizio": 28,
          "titolo": "La verosimiglianza del campione",
          "codice": "03"
        },
        {
          "inizio": 40,
          "titolo": "Il confronto fra generatori impliciti",
          "codice": "04"
        },
        {
          "inizio": 55,
          "titolo": "Le frequenze di una simulazione",
          "codice": "05"
        },
        {
          "inizio": 67,
          "titolo": "La legge di equilibrio di due spin",
          "codice": "06"
        },
        {
          "inizio": 79,
          "titolo": "Un campo trasverso su un qubit",
          "codice": "07"
        },
        {
          "inizio": 98,
          "titolo": "La decisione sulla sorgente",
          "codice": "08"
        }
      ],
      "parti": [
        {
          "inizio": 1,
          "titolo": "Le frequenze delle coppie",
          "codice": "01",
          "etichetta": "CAPITOLO 01"
        },
        {
          "inizio": 16,
          "titolo": "Il generatore di Born",
          "codice": "02",
          "etichetta": "CAPITOLO 02"
        },
        {
          "inizio": 28,
          "titolo": "La verosimiglianza",
          "codice": "03",
          "etichetta": "CAPITOLO 03"
        },
        {
          "inizio": 40,
          "titolo": "Il confronto fra distribuzioni",
          "codice": "04",
          "etichetta": "CAPITOLO 04"
        },
        {
          "inizio": 55,
          "titolo": "Il campionamento",
          "codice": "05",
          "etichetta": "CAPITOLO 05"
        },
        {
          "inizio": 67,
          "titolo": "I modelli termici",
          "codice": "06",
          "etichetta": "CAPITOLO 06"
        },
        {
          "inizio": 79,
          "titolo": "Il campo trasverso",
          "codice": "07",
          "etichetta": "CAPITOLO 07"
        },
        {
          "inizio": 98,
          "titolo": "La discriminazione",
          "codice": "08",
          "etichetta": "CAPITOLO 08"
        }
      ],
      "titoloIndice": "Indice degli otto capitoli",
      "ultimaVoce": "Fonti e approfondimenti",
      "qml": {
        "it": "Delle mille coppie osservate, novecento hanno bit uguali. Costruiamo un generatore che riproduca le frequenze congiunte e studiamo la misura necessaria per distinguere uno stato puro dalla miscela con la stessa diagonale.",
        "en": "The bits agree in 900 of the thousand observed pairs, although each column contains 500 zeros and 500 ones. A circuit and a thermal model reproduce the dependence between columns. The measurement basis then determines whether we can distinguish a pure state from a mixture with the same diagonal.",
        "esperimenti": [
          {
            "id": "M22.05",
            "it": "Generatore di Born",
            "en": "Born generator"
          },
          {
            "id": "M22.24",
            "it": "Stato puro e miscela",
            "en": "Pure state and mixture"
          }
        ],
        "esercizi": [
          {
            "pagina": 14,
            "en": "Exercise 1. Unequal frequencies of the matching pairs"
          },
          {
            "pagina": 26,
            "en": "Exercise 2. The inverse circuit"
          },
          {
            "pagina": 38,
            "en": "Exercise 3. Curvature at the minimum"
          },
          {
            "pagina": 53,
            "en": "Exercise 4. A step with three sets of shots"
          },
          {
            "pagina": 65,
            "en": "Exercise 5. The first occurrence"
          },
          {
            "pagina": 77,
            "en": "Exercise 6. Predicting the hidden spin"
          },
          {
            "pagina": 96,
            "en": "Exercise 7. Response in a purely transverse field"
          },
          {
            "pagina": 116,
            "en": "Exercise 8. The limit without flips"
          }
        ]
      }
    },
    {
      "numero": 23,
      "titolo": "Apprendimento da stati quantistici",
      "introduzione": "Una coppia di Bell e la miscela equiprobabile di 00 e 11 hanno le stesse frequenze nella base di calcolo. In X la probabilità di accordo fra i rivelatori vale uno per la coppia e un mezzo per la miscela. La stima delle correlazioni si estende poi a quattro spin e alla catena di Ising, dove nuove configurazioni mettono alla prova la soglia appresa.",
      "pdf": "Slide/Modulo_23/Modulo_23.pdf",
      "inglese": {
        "titolo": "Learning from quantum states",
        "pdf": "Slide/Modulo_23/Modulo_23_en.pdf",
        "parti": [
          "Identifying the source",
          "State tomography",
          "Targeted measurements",
          "Classical shadows",
          "Sample estimates",
          "Compression",
          "Many-spin correlations",
          "Phases of matter"
        ],
        "titoli": [
          "Learning from quantum states",
          "Two sources with identical frequencies",
          "Module contents",
          "The two preparations",
          "Locating the coherences",
          "The difference between the states",
          "Signs in the X basis",
          "A decision based on parity",
          "Several copies from the same source",
          "The collective decision bound",
          "A continuous family of sources",
          "Three correlations in the family",
          "Estimation under a model",
          "Exercise 1. Repeated observations of one source",
          "Solution 1. Risk and conditional probability",
          "Single-qubit tomography",
          "The eigenvalue constraint",
          "Three sets of measurements",
          "Reconstructing the coherences",
          "Frequencies outside the Bloch ball",
          "Density matrix coefficients",
          "Pauli products as a basis",
          "The inversion formula",
          "Nine local settings",
          "A correlation from four outcomes",
          "Exercise 2. A phase outside the model",
          "Solution 2. The imaginary phase contribution",
          "Choosing a measurement in advance",
          "Standard error of a mean sign",
          "An interval from counts",
          "No observed mismatches",
          "Dividing the copies",
          "Compatibility of the three products",
          "A circuit for Bell basis readout",
          "Dependence among simultaneous estimates",
          "Sensitivity to readout errors",
          "Correcting the mean",
          "Exercise 3. Copies needed after correction",
          "Solution 3. Cost of correction",
          "An archive of random measurements",
          "Information loss on one wire",
          "Inverting the measurement channel",
          "Estimating one coordinate",
          "Inversion on two qubits",
          "Weight nine for the XX correlation",
          "Two moments of the random estimate",
          "Weight of a Pauli string",
          "Several queries on the same record",
          "Covariance across incompatible settings",
          "Fidelity with the Bell state",
          "Variability of estimated fidelity",
          "Choice after data collection",
          "Exercise 4. Favoring one basis",
          "Solution 4. Cost of less frequent bases",
          "Nine hundred simulated pairs",
          "The probabilities used in the simulation",
          "Counting matching settings",
          "Two fidelities from the same sample",
          "Averaging over matching records",
          "Precision for a fixed number of copies",
          "Twenty thousand repetitions of the experiment",
          "The probability of a large error",
          "The median of means",
          "A bound for the whole family",
          "Exercise 5. One hundred correlations",
          "Solution 5. The cost of the maximum weight",
          "Compressing a source",
          "The second wire after the CNOT",
          "Recovering complex amplitudes",
          "A reference outside the memory",
          "An input outside the subspace",
          "A rotated source",
          "A one-parameter autoencoder",
          "The measurement used for training",
          "The maximum mean fidelity",
          "An update from counts alone",
          "Exercise 6. A wire that remains correlated",
          "Solution 6. Two different criteria",
          "Correlations of four spins",
          "The magnetization of a configuration",
          "The second moment of magnetization",
          "Coherence between the two orientations",
          "Configurations in the X basis",
          "An estimate of weight four",
          "A lower bound on GHZ fidelity",
          "An example with finite counts",
          "The threshold for genuine entanglement",
          "Input data for a classical network",
          "Pairwise reduction in a quantum network",
          "A circuit for extracting parity",
          "A shared angle across pairs",
          "Choosing the readout angle",
          "Resources for the comparison",
          "A rule for three sources",
          "Confusion probabilities",
          "Exercise 7. Four copies for the decision",
          "Solution 7. One copy in Z and three in X",
          "A spin chain in a transverse field",
          "The two limits of the Ising model",
          "Symmetry of the finite ring",
          "The diagonal in the computational basis",
          "One column of the matrix",
          "Computing the ground state",
          "Configuration probabilities",
          "Absolute magnetization",
          "Two moments from the same distribution",
          "The effect of size on the second moment",
          "The Binder cumulant",
          "Crossings of finite-size curves",
          "Classifying a single string",
          "Selecting a threshold on four sites",
          "Testing on intermediate fields",
          "Training on the other two sizes",
          "Interpreting the class probability",
          "A protocol for experimental data",
          "Exercise 8. Uncertainty in the test",
          "Solution 8. A test at two fields",
          "Reading guide",
          "Exercises and solutions",
          "References and further reading"
        ],
        "lezioni": {
          "M23.01": {
            "titolo": "The Bell source and the mixture",
            "verifica": [
              "Write the density matrices of the Bell pair Φ⁺ and the equal mixture of 00 and 11 in the computational basis. Identify the entries that differ and choose a measurement that reveals their effect.",
              "In the order 00, 01, 10, 11 both diagonals are (1/2, 0, 0, 1/2). Entries (00,11) and (11,00) are 1/2 for Φ⁺ and zero for the mixture. All remaining entries vanish. The Z frequencies agree. In X the detectors agree with probability 1 for Φ⁺ and 1/2 for the mixture."
            ]
          },
          "M23.02": {
            "titolo": "Parity as an optimal measurement",
            "verifica": [
              "Find the success probability for one copy and two equally likely sources.",
              "The X signs always agree for the pure state and agree half the time for the mixture. Choosing the pure state on agreement gives 1/2 + 1/4 = 3/4."
            ]
          },
          "M23.03": {
            "titolo": "Independent copies and the phase sign",
            "verifica": [
              "After six positive parities, find the posterior probability of the original mixture.",
              "The likelihood ratio of mixture to pure state is 1/64. With equal priors, normalization gives probability 1/65 for the mixture."
            ]
          },
          "M23.04": {
            "titolo": "Bloch coordinates and positivity",
            "verifica": [
              "Find the determinant of the state with Bloch vector (0.4, −0.2, 0.6).",
              "The squared norm is 0.56. The determinant is (1 − 0.56)/4 = 0.11 and both eigenvalues are positive."
            ]
          },
          "M23.05": {
            "titolo": "The Pauli basis and state coefficients",
            "verifica": [
              "How many free real coefficients describe a generic three-qubit state?",
              "There are 4³ Pauli products. The identity coefficient is fixed, leaving 63 parameters."
            ]
          },
          "M23.06": {
            "titolo": "Local bases and complex phases",
            "verifica": [
              "Distinguish a normalized superposition of 00 and i times 11 from the equal mixture of the same two strings.",
              "The expectation of XY is one for the superposition and zero for the mixture. The three products with matching axes are insufficient."
            ]
          },
          "M23.07": {
            "titolo": "Sign counts and confidence intervals",
            "verifica": [
              "With no disagreements in 100 copies, find the one-sided 95% upper confidence bound.",
              "For disagreement probability p, the probability of zero disagreements is (1 − p)¹⁰⁰. Setting this to 0.05 gives p = 1 − 0.05^(1/100), about 0.02951."
            ]
          },
          "M23.08": {
            "titolo": "Local measurements and Bell readout",
            "verifica": [
              "If the Bell measurement gives 10, find the signs of XX, YY and ZZ.",
              "The first bit means negative XX and the second means positive ZZ. Negating the product of those two signs gives positive YY."
            ]
          },
          "M23.09": {
            "titolo": "Readout calibration",
            "verifica": [
              "Find the observed XX mean if each sign flips independently with probability 0.05 and the ideal mean is 0.8.",
              "Each wire contributes a factor of 0.9. The product mean drops to 0.9² × 0.8 = 0.648."
            ]
          },
          "M23.10": {
            "titolo": "Reconstruction from random bases",
            "verifica": [
              "Find the eigenvalues of the single-shot estimator 3P − I for a rank-one qubit projector.",
              "On the range of P the eigenvalue is 3 − 1 = 2. On the orthogonal complement it is −1. Averaging the estimator over bases and outcomes recovers the state."
            ]
          },
          "M23.11": {
            "titolo": "Pauli string weight and covariance",
            "verifica": [
              "In 900 trials with independent uniform Pauli bases, how often do we expect to measure XIZI directly?",
              "Two axes must match and we may choose the other two freely. The match probability is 1/9, giving 100 expected matches."
            ]
          },
          "M23.12": {
            "titolo": "Fidelity from several correlations",
            "verifica": [
              "Find the squared fidelity with Φ⁺ given XX, YY and ZZ means of 0.8, −0.8 and 1.",
              "The projector onto Φ⁺ is (II + XX − YY + ZZ)/4. Substitution gives (1 + 0.8 + 0.8 + 1)/4 = 0.9."
            ]
          },
          "M23.13": {
            "titolo": "Reconstructing the simulated sample",
            "verifica": [
              "Why do 111 positive and 10 negative products in the XX rows give two different estimates?",
              "The linear estimator divides 9 × 101 by all 900 copies and gives 1.01. The conditional estimator divides 101 by the 121 matching cases and gives about 0.83471."
            ]
          },
          "M23.14": {
            "titolo": "Precision of three protocols",
            "verifica": [
              "If only XX matters, what is the cost of splitting 900 copies equally across three bases?",
              "The useful product count drops from 900 to 300. For a mean of 0.8 the standard error increases by a factor of √3, from 0.02 to about 0.03464."
            ]
          },
          "M23.15": {
            "titolo": "Guarantees for many observables",
            "verifica": [
              "How does the block size change if the maximum weight rises from two to four?",
              "At fixed precision, the bound scales as three raised to the weight. The block grows from 3,600 to 32,400 rows, a factor of nine."
            ]
          },
          "M23.16": {
            "titolo": "The logical qubit and its reference",
            "verifica": [
              "Which state is retained for input amplitudes √3/2 on 00 and i/2 on 11?",
              "The CNOT maps 11 to 10 and leaves 00 unchanged. The retained first qubit carries the same amplitudes and preserves their relative phase."
            ]
          },
          "M23.17": {
            "titolo": "A rotated source and its encoder",
            "verifica": [
              "Choose the encoder angle that cancels the source rotation.",
              "The adjacent CNOT gates cancel, leaving a rotation through a − θ. Choosing θ = a modulo 2π gives mean fidelity 0.9."
            ]
          },
          "M23.18": {
            "titolo": "Gradient and reconstruction quality",
            "verifica": [
              "Give the example where the frequency of zeros overestimates reconstruction fidelity.",
              "The equal superposition of 00 and 10 becomes entangled after the CNOT. The probability of zero is 1/2, but the fidelity after discarding and decoding is 1/4."
            ]
          },
          "M23.19": {
            "titolo": "Orientations and four-spin parity",
            "verifica": [
              "Which pairs of expectations of M² and XXXX distinguish the three sources?",
              "GHZ gives (1, 1), the mixture gives (1, 0) and the product of four plus states gives (1/4, 1). Mean magnetization alone vanishes in all three cases."
            ]
          },
          "M23.20": {
            "titolo": "GHZ fidelity from two bases",
            "verifica": [
              "Given exact probabilities 0.94 for alignment and 0.92 for positive parity, find the implied lower bound on fidelity.",
              "The projectors commute and their product projects onto GHZ. The fidelity is at least 0.94 + 0.92 − 1 = 0.86. Finite sample frequencies require a correction to this bound."
            ]
          },
          "M23.21": {
            "titolo": "Two-spin reductions and classification",
            "verifica": [
              "Allocate four copies between Z and X to minimize the error of the three-class rule.",
              "With one copy in Z and three in X, the two confusion probabilities are each 1/8. With equal class weights the risk is (1/8 + 1/8)/3 = 1/12."
            ]
          },
          "M23.22": {
            "titolo": "The Ising chain and the transverse field",
            "verifica": [
              "Find the diagonal energies of 0011 and 0101 on a four-site ring.",
              "The first string has two mismatched neighbors and the second has four. In units of J the energies are zero and four, although both strings have zero magnetization."
            ]
          },
          "M23.23": {
            "titolo": "Moments and the Binder cumulant",
            "verifica": [
              "For four sites and relative field one, compute the second moment.",
              "Alignment contributes 0.66502909. The group with absolute magnetization 1/2 adds 0.25 × 1/4. The sum is about 0.72752909."
            ]
          },
          "M23.24": {
            "titolo": "The learned threshold and the test fields",
            "verifica": [
              "At four sites, the two test fields yield 723 and 611 alignments per thousand. Find the balanced accuracy.",
              "A threshold of one identifies 723 low-field and 389 high-field cases. The accuracy is 1,112/2,000 = 0.556. This test alone cannot locate a transition in the infinite-system limit."
            ]
          }
        }
      },
      "pagine": 120,
      "edizione": "Ars Computandi Quantica",
      "lezioni": [
        {
          "id": "M23.01",
          "titolo": "La sorgente di Bell e la miscela",
          "da": 1,
          "a": 5,
          "letture": [
            "bell"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "S. M. Barnett, S. Croke",
            "url": "https://arxiv.org/abs/0810.1970"
          }
        },
        {
          "id": "M23.02",
          "titolo": "La parità come misura ottima",
          "da": 6,
          "a": 8,
          "letture": [
            "meas"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "S. M. Barnett, S. Croke",
            "url": "https://arxiv.org/abs/0810.1970"
          }
        },
        {
          "id": "M23.03",
          "titolo": "Le copie indipendenti e il segno di fase",
          "da": 9,
          "a": 15,
          "letture": [
            "mix"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "S. M. Barnett, S. Croke",
            "url": "https://arxiv.org/abs/0810.1970"
          }
        },
        {
          "id": "M23.04",
          "titolo": "Le coordinate di Bloch e la positività",
          "da": 16,
          "a": 20,
          "letture": [
            "rho"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "D. F. V. James et al.",
            "url": "https://arxiv.org/abs/quant-ph/0103121"
          }
        },
        {
          "id": "M23.05",
          "titolo": "La base di Pauli e i coefficienti dello stato",
          "da": 21,
          "a": 23,
          "letture": [
            "pauli"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "D. F. V. James et al.",
            "url": "https://arxiv.org/abs/quant-ph/0103121"
          }
        },
        {
          "id": "M23.06",
          "titolo": "Le basi locali e le fasi complesse",
          "da": 24,
          "a": 27,
          "letture": [
            "phase"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "D. F. V. James et al.",
            "url": "https://arxiv.org/abs/quant-ph/0103121"
          }
        },
        {
          "id": "M23.07",
          "titolo": "I conteggi di segni e gli intervalli",
          "da": 28,
          "a": 31,
          "letture": [
            "meas"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "D. F. V. James et al.",
            "url": "https://arxiv.org/abs/quant-ph/0103121"
          }
        },
        {
          "id": "M23.08",
          "titolo": "Le misure locali e la lettura di Bell",
          "da": 32,
          "a": 35,
          "letture": [
            "bell"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "D. F. V. James et al.",
            "url": "https://arxiv.org/abs/quant-ph/0103121"
          }
        },
        {
          "id": "M23.09",
          "titolo": "La calibrazione delle letture",
          "da": 36,
          "a": 39,
          "letture": [
            "meas"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "D. F. V. James et al.",
            "url": "https://arxiv.org/abs/quant-ph/0103121"
          }
        },
        {
          "id": "M23.10",
          "titolo": "La ricostruzione da basi casuali",
          "da": 40,
          "a": 44,
          "letture": [
            "proj"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "H.-Y. Huang, R. Kueng, J. Preskill",
            "url": "https://arxiv.org/abs/2002.08953"
          }
        },
        {
          "id": "M23.11",
          "titolo": "Il peso delle stringhe e la covarianza",
          "da": 45,
          "a": 49,
          "letture": [
            "tensor"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "H.-Y. Huang, R. Kueng, J. Preskill",
            "url": "https://arxiv.org/abs/2002.08953"
          }
        },
        {
          "id": "M23.12",
          "titolo": "La fedeltà da più correlazioni",
          "da": 50,
          "a": 54,
          "letture": [
            "bell"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "H.-Y. Huang, R. Kueng, J. Preskill",
            "url": "https://arxiv.org/abs/2002.08953"
          }
        },
        {
          "id": "M23.13",
          "titolo": "La ricostruzione del campione simulato",
          "da": 55,
          "a": 59,
          "letture": [
            "meas"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "H.-Y. Huang, R. Kueng, J. Preskill",
            "url": "https://arxiv.org/abs/2002.08953"
          }
        },
        {
          "id": "M23.14",
          "titolo": "La precisione dei tre protocolli",
          "da": 60,
          "a": 62,
          "letture": [
            "pauli"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "H.-Y. Huang, R. Kueng, J. Preskill",
            "url": "https://arxiv.org/abs/2002.08953"
          }
        },
        {
          "id": "M23.15",
          "titolo": "Le garanzie per molte osservabili",
          "da": 63,
          "a": 66,
          "letture": [
            "meas"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "H.-Y. Huang, R. Kueng, J. Preskill",
            "url": "https://arxiv.org/abs/2002.08953"
          }
        },
        {
          "id": "M23.16",
          "titolo": "Il qubit logico e il riferimento",
          "da": 67,
          "a": 70,
          "letture": [
            "ctrl"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "J. Romero et al.",
            "url": "https://arxiv.org/abs/1612.02806"
          }
        },
        {
          "id": "M23.17",
          "titolo": "La sorgente ruotata e il codificatore",
          "da": 71,
          "a": 74,
          "letture": [
            "rot"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "J. Romero et al.",
            "url": "https://arxiv.org/abs/1612.02806"
          }
        },
        {
          "id": "M23.18",
          "titolo": "Il gradiente e la qualità della ricostruzione",
          "da": 75,
          "a": 78,
          "letture": [
            "red"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "J. Romero et al.",
            "url": "https://arxiv.org/abs/1612.02806"
          }
        },
        {
          "id": "M23.19",
          "titolo": "Le orientazioni e la parità di quattro spin",
          "da": 79,
          "a": 84,
          "letture": [
            "tensor"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "G. Tóth, O. Gühne",
            "url": "https://arxiv.org/abs/quant-ph/0405165"
          }
        },
        {
          "id": "M23.20",
          "titolo": "La fedeltà GHZ da due basi",
          "da": 85,
          "a": 88,
          "letture": [
            "sch"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "G. Tóth, O. Gühne",
            "url": "https://arxiv.org/abs/quant-ph/0405165"
          }
        },
        {
          "id": "M23.21",
          "titolo": "La riduzione a coppie e la classificazione",
          "da": 89,
          "a": 97,
          "letture": [
            "circ"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "I. Cong, S. Choi, M. D. Lukin",
            "url": "https://arxiv.org/abs/1810.03787"
          }
        },
        {
          "id": "M23.22",
          "titolo": "La catena di Ising e il campo trasverso",
          "da": 98,
          "a": 103,
          "letture": [
            "eig"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "P. Pfeuty",
            "url": "https://www.sciencedirect.com/science/article/pii/0003491670902708"
          }
        },
        {
          "id": "M23.23",
          "titolo": "I momenti e il cumulante di Binder",
          "da": 104,
          "a": 109,
          "letture": [
            "ev"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "P. Pfeuty",
            "url": "https://www.sciencedirect.com/science/article/pii/0003491670902708"
          }
        },
        {
          "id": "M23.24",
          "titolo": "La soglia appresa e i campi di prova",
          "da": 110,
          "a": 120,
          "letture": [
            "meas"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "P. Pfeuty",
            "url": "https://www.sciencedirect.com/science/article/pii/0003491670902708"
          }
        }
      ],
      "titoli": [
        "Apprendimento da stati quantistici",
        "Due sorgenti con le stesse frequenze",
        "Indice del modulo",
        "Le due preparazioni",
        "La posizione delle coerenze",
        "La differenza fra gli stati",
        "I segni nella base X",
        "Una decisione a partire dalla parità",
        "Più copie della stessa sorgente",
        "Il limite della decisione collettiva",
        "Una famiglia continua di sorgenti",
        "Le tre correlazioni della famiglia",
        "La stima che usa il modello",
        "Esercizio 1. Più osservazioni della stessa sorgente",
        "Soluzione 1. Il rischio e la probabilità condizionata",
        "La tomografia di un qubit",
        "Il vincolo sugli autovalori",
        "Tre serie di letture",
        "La ricostruzione delle coerenze",
        "Frequenze fuori dalla sfera",
        "I coefficienti della matrice densità",
        "I prodotti di Pauli come base",
        "La formula di inversione",
        "Le nove configurazioni locali",
        "Una correlazione ricavata dai quattro esiti",
        "Esercizio 2. Una fase fuori dal modello",
        "Soluzione 2. Il contributo della fase immaginaria",
        "Una misura scelta in anticipo",
        "L’errore standard di una media di segni",
        "Un intervallo ricavato dai conteggi",
        "Il caso di zero disaccordi",
        "La ripartizione delle copie",
        "La compatibilità dei tre prodotti",
        "Il circuito per leggere la base di Bell",
        "La dipendenza fra stime simultanee",
        "La sensibilità agli errori di lettura",
        "La correzione della media",
        "Esercizio 3. Il numero di copie dopo la correzione",
        "Soluzione 3. Il costo della correzione",
        "Un archivio di misure casuali",
        "La perdita di informazione su un solo filo",
        "L’inversione del canale di misura",
        "La stima di una coordinata",
        "L’inversione su due qubit",
        "Il peso nove per la correlazione XX",
        "I due momenti della stima casuale",
        "Il peso di una stringa di Pauli",
        "Più interrogazioni sulla stessa riga",
        "La covarianza fra basi incompatibili",
        "La fedeltà con lo stato di Bell",
        "La dispersione della fedeltà stimata",
        "La scelta dopo la raccolta",
        "Esercizio 4. Una base scelta più spesso",
        "Soluzione 4. Il costo delle basi meno frequenti",
        "Le novecento coppie simulate",
        "Le probabilità del simulatore",
        "Il conteggio delle basi coincidenti",
        "Due fedeltà dallo stesso campione",
        "La media sulle sole righe utili",
        "La precisione a parità di copie",
        "Ventimila ripetizioni dell’esperimento",
        "La probabilità di un errore grande",
        "La mediana delle medie",
        "Un limite valido per tutta la famiglia",
        "Esercizio 5. Cento correlazioni",
        "Soluzione 5. Il costo del peso massimo",
        "La compressione di una sorgente",
        "Il secondo filo dopo la CNOT",
        "La ricostruzione delle ampiezze complesse",
        "Un riferimento esterno alla memoria",
        "Un ingresso fuori dal sottospazio",
        "Una sorgente ruotata",
        "Un autoencoder con un parametro",
        "La misura usata per l’addestramento",
        "Il massimo della fedeltà media",
        "Un aggiornamento dai soli conteggi",
        "Esercizio 6. Un filo ancora correlato",
        "Soluzione 6. Due criteri distinti",
        "Le correlazioni di quattro spin",
        "La magnetizzazione di una configurazione",
        "Il secondo momento della magnetizzazione",
        "La coerenza fra le due orientazioni",
        "Le configurazioni nella base X",
        "Una stima con peso quattro",
        "Un limite inferiore per la fedeltà GHZ",
        "Un esempio con conteggi finiti",
        "La soglia per l’entanglement genuino",
        "I dati in ingresso a una rete classica",
        "La riduzione a coppie di una rete quantistica",
        "Un circuito che estrae la parità",
        "Un angolo condiviso fra le coppie",
        "La scelta dell’angolo di lettura",
        "Le risorse del confronto",
        "Una regola per tre sorgenti",
        "Le probabilità di confusione",
        "Esercizio 7. Quattro copie per la decisione",
        "Soluzione 7. Una copia in Z e tre in X",
        "Una catena di spin in campo trasverso",
        "I due limiti del modello di Ising",
        "La simmetria dell’anello finito",
        "La diagonale nella base di calcolo",
        "Una colonna della matrice",
        "Il calcolo del fondamentale",
        "Le probabilità delle configurazioni",
        "Il valore assoluto della magnetizzazione",
        "Due momenti dalla stessa distribuzione",
        "L’effetto della dimensione sul secondo momento",
        "Il cumulante di Binder",
        "Gli incroci fra curve finite",
        "La classificazione di una singola stringa",
        "La selezione della soglia su quattro siti",
        "La prova sui campi intermedi",
        "L’addestramento sulle altre due taglie",
        "Il significato della probabilità di classe",
        "Un protocollo per dati sperimentali",
        "Esercizio 8. L’incertezza della prova",
        "Soluzione 8. Una verifica su due campi",
        "Guida alla lettura",
        "Esercizi e soluzioni",
        "Fonti e approfondimenti"
      ],
      "capitoli": [
        {
          "inizio": 2,
          "titolo": "Due sorgenti con le stesse frequenze",
          "codice": "01"
        },
        {
          "inizio": 16,
          "titolo": "La tomografia di un qubit",
          "codice": "02"
        },
        {
          "inizio": 28,
          "titolo": "Una misura scelta in anticipo",
          "codice": "03"
        },
        {
          "inizio": 40,
          "titolo": "Un archivio di misure casuali",
          "codice": "04"
        },
        {
          "inizio": 55,
          "titolo": "Le novecento coppie simulate",
          "codice": "05"
        },
        {
          "inizio": 67,
          "titolo": "La compressione di una sorgente",
          "codice": "06"
        },
        {
          "inizio": 79,
          "titolo": "Le correlazioni di quattro spin",
          "codice": "07"
        },
        {
          "inizio": 98,
          "titolo": "Una catena di spin in campo trasverso",
          "codice": "08"
        }
      ],
      "parti": [
        {
          "inizio": 1,
          "titolo": "La scelta della sorgente",
          "codice": "01",
          "etichetta": "CAPITOLO 01"
        },
        {
          "inizio": 16,
          "titolo": "La tomografia di stato",
          "codice": "02",
          "etichetta": "CAPITOLO 02"
        },
        {
          "inizio": 28,
          "titolo": "Le misure mirate",
          "codice": "03",
          "etichetta": "CAPITOLO 03"
        },
        {
          "inizio": 40,
          "titolo": "Le ombre classiche",
          "codice": "04",
          "etichetta": "CAPITOLO 04"
        },
        {
          "inizio": 55,
          "titolo": "Le stime da campioni",
          "codice": "05",
          "etichetta": "CAPITOLO 05"
        },
        {
          "inizio": 67,
          "titolo": "La compressione",
          "codice": "06",
          "etichetta": "CAPITOLO 06"
        },
        {
          "inizio": 79,
          "titolo": "Le correlazioni di molti spin",
          "codice": "07",
          "etichetta": "CAPITOLO 07"
        },
        {
          "inizio": 98,
          "titolo": "Le fasi della materia",
          "codice": "08",
          "etichetta": "CAPITOLO 08"
        }
      ],
      "titoloIndice": "Indice degli otto capitoli",
      "ultimaVoce": "Fonti e approfondimenti",
      "qml": {
        "it": "La scelta della base determina la precisione con cui stimiamo una correlazione. Dalle coppie di Bell passiamo a quattro spin e poi a una catena di Ising, dove usiamo configurazioni nuove per verificare la soglia appresa.",
        "en": "A Bell pair and an equal mixture of 00 and 11 have the same computational basis frequencies. In X the detectors agree with probability one for the pair and one half for the mixture. We extend correlation estimation to four spins and then to an Ising chain, where fresh configurations test the learned threshold.",
        "esperimenti": [
          {
            "id": "M23.14",
            "it": "Stime di XX",
            "en": "Estimating XX"
          },
          {
            "id": "M23.21",
            "it": "Quattro spin",
            "en": "Four spins"
          }
        ],
        "esercizi": [
          {
            "pagina": 14,
            "en": "Exercise 1. Repeated observations of one source"
          },
          {
            "pagina": 26,
            "en": "Exercise 2. A phase outside the model"
          },
          {
            "pagina": 38,
            "en": "Exercise 3. Copies needed after correction"
          },
          {
            "pagina": 53,
            "en": "Exercise 4. Favoring one basis"
          },
          {
            "pagina": 65,
            "en": "Exercise 5. One hundred correlations"
          },
          {
            "pagina": 77,
            "en": "Exercise 6. A wire that remains correlated"
          },
          {
            "pagina": 96,
            "en": "Exercise 7. Four copies for the decision"
          },
          {
            "pagina": 116,
            "en": "Exercise 8. Uncertainty in the test"
          }
        ]
      }
    },
    {
      "numero": 24,
      "titolo": "Processi quantistici e vantaggio computazionale",
      "introduzione": "Inviando metà di una coppia di Bell attraverso il canale, cento prodotti negativi su mille misure in X danno una stima di 0,10 per la probabilità di inversione della fase se il riferimento è ideale. Quando anche la memoria è rumorosa, il tempo necessario per calibrarla può cambiare la scelta della misura più precisa.",
      "pdf": "Slide/Modulo_24/Modulo_24.pdf",
      "inglese": {
        "titolo": "Quantum processes and computational advantage",
        "pdf": "Slide/Modulo_24/Modulo_24_en.pdf",
        "parti": [
          "The Pauli channel",
          "Local probes",
          "Bell probes",
          "Memory noise",
          "Process tomography",
          "Constrained estimation",
          "Hamiltonian dynamics",
          "Quantum advantage"
        ],
        "titoli": [
          "Quantum processes and computational advantage",
          "Phase loss in a Bell pair",
          "Module contents",
          "The reference and the transmitted system",
          "The phase-flip channel",
          "Two readout distributions",
          "A thousand products of signs",
          "The same information with one qubit",
          "The four Pauli operations",
          "How an error affects the sign",
          "Flip probabilities",
          "Three contraction factors",
          "Two channels with the same response along X",
          "Exercise 1. Two available axes",
          "Solution 1. The segment of compatible models",
          "Inverting three local measurements",
          "The physical region of frequencies",
          "An experiment with twelve hundred uses",
          "Recovering the full distribution",
          "Fluctuations of the three counts",
          "Precision of local probes",
          "An interval from observed data",
          "Allocating uses across bases",
          "Optimal allocation in the local model",
          "The gain from optimal allocation",
          "Exercise 2. A target precision",
          "Solution 2. The cost of a uniform guarantee",
          "An entangled probe",
          "The action of the four operators",
          "Orthogonality of the four outputs",
          "Decoding in the Bell basis",
          "Frequency of the Z label",
          "The joint law of frequencies",
          "Precision of joint readout",
          "Information in a single label",
          "Precision for another target",
          "Physical cost per trial",
          "Exercise 3. The overall error rate",
          "Solution 3. The probability of any error",
          "An error on the reference",
          "Exchanges between categories",
          "A three percent memory error rate",
          "Bias and dispersion",
          "The limit of repetition",
          "Inverting the memory response",
          "Correcting a count by hand",
          "Variance after inversion",
          "The statistical cost of correction",
          "Loss of identifiability",
          "Ten thousand repetitions of the experiment",
          "Simulated means and errors",
          "Calibration with a separate sample",
          "Exercise 4. Allocating an experimental budget",
          "Solution 4. Trials reserved for memory",
          "The normalized Choi state",
          "Reconstructing the output from blocks",
          "Trace preservation",
          "Complete positivity",
          "Transposition as a counterexample",
          "Bell diagonal entries and coherences",
          "A test separating the two models",
          "Four inputs for process tomography",
          "Columns of the transfer matrix",
          "A channel that moves the center",
          "Exercise 5. Translation from output data",
          "Solution 5. An out-of-sample prediction",
          "The likelihood of a process",
          "Estimation under physical constraints",
          "A sample incompatible with the model",
          "Reduction to two variables",
          "The boundary equation",
          "The physically admissible maximum",
          "Comparing two corrections",
          "State preparation and measurement errors",
          "Two explanations for the same attenuation",
          "Dependence on the number of passes",
          "Exercise 6. A depth for validation",
          "Solution 6. A two-pass prediction",
          "The frequency of an unknown rotation",
          "Two components of precession",
          "Two hypotheses for the frequency",
          "Three positive signs out of four",
          "Updating the probabilities",
          "A prediction before the next measurement",
          "Coincident projections along X",
          "Measuring Y at time two",
          "Two branches of the updated decision",
          "Adaptive experiment selection",
          "Expected information and waiting time",
          "A continuous frequency and its aliases",
          "Phase from two empirical frequencies",
          "Fisher information in a single readout",
          "A local precision bound",
          "Contrast loss at long times",
          "Two coupled spins",
          "Exercise 7. A prediction for the control spin",
          "Solution 7. Contrast of a coupled spin",
          "Conditions for a fair comparison",
          "A parity classifier",
          "Benchmarks on classical data",
          "The cost of the requested output",
          "Memory as a learning resource",
          "A bosonic displacement process",
          "Learning with noisy memory",
          "Error strings on multiple qubits",
          "Eigenvalues of the channel",
          "A distribution with correlated errors",
          "Inverting the commutation signs",
          "Readout with n Bell pairs",
          "A simultaneous precision bound",
          "Channel uses and output size",
          "A bound for experiments without ancillas",
          "The duration of one trial",
          "Available time with noisy memory",
          "Validation on independent data",
          "Exercise 8. Calibration time",
          "Solution 8. Comparison at fixed time",
          "Reading guide",
          "Exercises and solutions",
          "References and further reading"
        ],
        "lezioni": {
          "M24.01": {
            "titolo": "A Bell pair as a channel probe",
            "verifica": [
              "A Z error acts on the second qubit of Φ⁺ with probability p. Compute the probabilities of 00 and 11 in the computational basis and the mean of the product XX.",
              "Z changes the relative sign of the two amplitudes, taking Φ⁺ to Φ⁻. Since their magnitudes stay fixed, P(00) = P(11) = 1/2 for any p. The product XX is +1 for Φ⁺ and −1 for Φ⁻, so its mean is (1 − p) − p = 1 − 2p."
            ]
          },
          "M24.02": {
            "titolo": "Estimating the phase error",
            "verifica": [
              "A thousand pairs give a hundred negative products in the X basis. Estimate the phase error probability.",
              "The mean product is (900 − 100)/1,000 = 0.8. With Z errors alone this gives p = (1 − 0.8)/2 = 0.10. A local probe in the plus state has the same precision."
            ]
          },
          "M24.03": {
            "titolo": "Flips along the Pauli axes",
            "verifica": [
              "Do flips in the Z basis directly reveal the weight of the Z error?",
              "The observed probability is pX + pY. Both X and Y reverse the Z sign, while I and Z preserve it."
            ]
          },
          "M24.04": {
            "titolo": "Reconstructing the probabilities",
            "verifica": [
              "Why is there a subtraction in the expression for the weight of Z?",
              "Adding the flip probabilities along X and Y counts the weight of Z twice and those of X and Y once each. Subtracting the Z-axis flip probability leaves twice the desired weight."
            ]
          },
          "M24.05": {
            "titolo": "Dispersion and confidence intervals",
            "verifica": [
              "Find the variance of the local estimate for 400 preparations per axis and flip probabilities 0.15, 0.25 and 0.20.",
              "The three indicator variances sum to 0.475. Taking a signed half-sum introduces a factor of one quarter in the variance. The result is 0.475/1,600 = 0.000296875."
            ]
          },
          "M24.06": {
            "titolo": "Allocating the probes",
            "verifica": [
              "How should we divide probes among the three axes to minimize the variance of linear inversion?",
              "Allocate counts in proportion to the standard deviations of the three indicators. For 1,200 uses, one allocation is 360, 437 and 403 probes."
            ]
          },
          "M24.07": {
            "titolo": "The four Bell states at the output",
            "verifica": [
              "How do we identify a Y error in the Bell measurement?",
              "On the second wire, Y maps Φ⁺ to iΨ⁻. The global phase cancels in the projector and the readout circuit returns 11."
            ]
          },
          "M24.08": {
            "titolo": "Joint frequencies and precision",
            "verifica": [
              "Find the covariance of the I and Z frequencies for 1,200 uses with ideal memory.",
              "The categories are mutually exclusive on each use. Their frequency covariance is −0.70 × 0.10/1,200, about −0.00005833."
            ]
          },
          "M24.09": {
            "titolo": "The target parameter and probe cost",
            "verifica": [
              "For the X contraction alone, which probe has lower variance for equal numbers of ideal uses?",
              "If all local probes measure X, both strategies produce signs with the same distribution. At 1,200 uses both standard deviations are about 0.02062."
            ]
          },
          "M24.10": {
            "titolo": "Label swaps caused by the memory",
            "verifica": [
              "With 3% phase noise in memory, how often does the readout indicate Z?",
              "Add the probability of Z on the system with intact memory to that of I on the system with a memory error. The result is 0.97 × 0.10 + 0.03 × 0.70 = 0.118."
            ]
          },
          "M24.11": {
            "titolo": "Correction and its variance",
            "verifica": [
              "What information is lost when the memory flips the phase with probability 1/2?",
              "The expected frequencies of I and Z become equal. Their combined weight remains identifiable, but recovering their difference would require division by zero."
            ]
          },
          "M24.12": {
            "titolo": "Repeated trials and calibration cost",
            "verifica": [
              "How does estimating memory errors on a separate sample affect precision?",
              "To first order, the variance gains a term of about 0.011856 divided by the number of calibration trials. With 1,200 uses and 400 calibration trials the standard deviation is about 0.01125."
            ]
          },
          "M24.13": {
            "titolo": "The Choi state and channel constraints",
            "verifica": [
              "Which partial trace of the normalized Choi state must equal I/2?",
              "Trace out the output qubit and keep the reference. This condition fixes four of the sixteen real parameters of a four-by-four Hermitian matrix."
            ]
          },
          "M24.14": {
            "titolo": "Coherence missed by Bell readout",
            "verifica": [
              "Distinguish a rotation through π/3 from a random Z error of probability 1/4.",
              "Prepare the plus state and measure Y. The positive outcome has probability about 0.93301 for the rotation and 0.5 for the mixture. Their Bell diagonals coincide."
            ]
          },
          "M24.15": {
            "titolo": "The four inputs for tomography",
            "verifica": [
              "Recover the Bloch-vector translation from the outputs at the Z poles.",
              "Take half the sum of the two output vectors. In the amplitude damping example the Z component is (1 − 0.28)/2 = 0.36."
            ]
          },
          "M24.16": {
            "titolo": "Likelihood with finite data",
            "verifica": [
              "What does a weight of −0.10 inferred from 10, 10 and 40 flips in a hundred trials per axis indicate?",
              "The empirical frequencies fall outside the physical region of the Pauli model. Fit the model subject to nonnegative probabilities that sum to one."
            ]
          },
          "M24.17": {
            "titolo": "The maximum on the physical boundary",
            "verifica": [
              "Which root of the boundary equation is admissible?",
              "The root (4 − √6)/10 is about 0.155051. The other exceeds 1/2 and would make the third flip probability greater than one."
            ]
          },
          "M24.18": {
            "titolo": "State preparation and measurement errors",
            "verifica": [
              "With means of 0.80 at depth zero and 0.56 at depth one, predict the mean at depth two.",
              "The ratio is 0.70. With stable external attenuation and an unchanged axis, the prediction is 0.80 × 0.70² = 0.392."
            ]
          },
          "M24.19": {
            "titolo": "Probabilities of two candidate frequencies",
            "verifica": [
              "Update two equally likely hypotheses after observing three positive signs in four X measurements at time one.",
              "The likelihoods are 27/64 and 3/64. The probability of the first frequency rises from 1/2 to 27/30 = 0.90."
            ]
          },
          "M24.20": {
            "titolo": "Choosing the next measurement adaptively",
            "verifica": [
              "At time two, what information does a Y reading offer compared with an X reading?",
              "The cosines coincide while the sines have opposite signs. A positive Y reading raises the probability of the first hypothesis from 0.90 to about 0.99209."
            ]
          },
          "M24.21": {
            "titolo": "Fisher information and interactions",
            "verifica": [
              "Separate the local frequency from the coupling of two spins.",
              "Preparing the second spin with opposite signs yields 1.4 and 0.6 radians per unit time. Their half-sum gives the frequency 1.0 and their half-difference gives the coupling 0.4."
            ]
          },
          "M24.22": {
            "titolo": "Comparison criteria and experiments",
            "verifica": [
              "Why does the parity problem on the square need a classical baseline beyond a linear model?",
              "The sign of the coordinate product gives the exact class at the vertices. Failure of a linear boundary alone tells us little about the cost of the best admissible classical strategy."
            ]
          },
          "M24.23": {
            "titolo": "Eigenvalues and sample complexity",
            "verifica": [
              "How many uses suffice for eight sites, tolerance 0.10 and overall failure probability 0.05?",
              "With ideal memory the simultaneous bound gives 2,956 uses. One observed string yields many signs, although listing all results requires 65,535 numbers."
            ]
          },
          "M24.24": {
            "titolo": "Precision at a fixed time budget",
            "verifica": [
              "With 2,400 time units, 300 calibration trials and a cost of three per pair, which strategy is more precise?",
              "The remaining time allows 700 pairs. First-order propagation gives a corrected standard deviation of about 0.01434, compared with 0.01218 for local probes. With calibration already available, the comparison reverses."
            ]
          }
        }
      },
      "pagine": 120,
      "edizione": "Ars Computandi Quantica",
      "lezioni": [
        {
          "id": "M24.01",
          "titolo": "La coppia di Bell come sonda del canale",
          "da": 1,
          "a": 6,
          "letture": [
            "bell"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "S. Chen, S. Zhou, A. Seif, L. Jiang",
            "url": "https://arxiv.org/abs/2108.08488"
          }
        },
        {
          "id": "M24.02",
          "titolo": "La stima dell’errore di fase",
          "da": 7,
          "a": 9,
          "letture": [
            "phase"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "S. Chen, S. Zhou, A. Seif, L. Jiang",
            "url": "https://arxiv.org/abs/2108.08488"
          }
        },
        {
          "id": "M24.03",
          "titolo": "Le inversioni lungo gli assi di Pauli",
          "da": 10,
          "a": 15,
          "letture": [
            "pauli"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "S. Chen, S. Zhou, A. Seif, L. Jiang",
            "url": "https://arxiv.org/abs/2108.08488"
          }
        },
        {
          "id": "M24.04",
          "titolo": "La ricostruzione delle probabilità",
          "da": 16,
          "a": 19,
          "letture": [
            "prob"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "S. Chen, S. Zhou, A. Seif, L. Jiang",
            "url": "https://arxiv.org/abs/2108.08488"
          }
        },
        {
          "id": "M24.05",
          "titolo": "La dispersione e gli intervalli",
          "da": 20,
          "a": 22,
          "letture": [
            "meas"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "S. Chen, S. Zhou, A. Seif, L. Jiang",
            "url": "https://arxiv.org/abs/2108.08488"
          }
        },
        {
          "id": "M24.06",
          "titolo": "La ripartizione delle sonde",
          "da": 23,
          "a": 27,
          "letture": [
            "prob"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "S. Chen, S. Zhou, A. Seif, L. Jiang",
            "url": "https://arxiv.org/abs/2108.08488"
          }
        },
        {
          "id": "M24.07",
          "titolo": "I quattro stati di Bell in uscita",
          "da": 28,
          "a": 31,
          "letture": [
            "tensor"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "S. Chen, S. Zhou, A. Seif, L. Jiang",
            "url": "https://arxiv.org/abs/2108.08488"
          }
        },
        {
          "id": "M24.08",
          "titolo": "Le frequenze congiunte e la precisione",
          "da": 32,
          "a": 34,
          "letture": [
            "meas"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "S. Chen, S. Zhou, A. Seif, L. Jiang",
            "url": "https://arxiv.org/abs/2108.08488"
          }
        },
        {
          "id": "M24.09",
          "titolo": "Il parametro richiesto e il costo della sonda",
          "da": 35,
          "a": 39,
          "letture": [
            "pauli"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "S. Chen, S. Zhou, A. Seif, L. Jiang",
            "url": "https://arxiv.org/abs/2108.08488"
          }
        },
        {
          "id": "M24.10",
          "titolo": "Lo scambio di etichette dovuto alla memoria",
          "da": 40,
          "a": 44,
          "letture": [
            "bell"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "A. Seif et al.",
            "url": "https://www.nature.com/articles/s41467-026-75553-0"
          }
        },
        {
          "id": "M24.11",
          "titolo": "La correzione e la sua varianza",
          "da": 45,
          "a": 49,
          "letture": [
            "mix"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "A. Seif et al.",
            "url": "https://www.nature.com/articles/s41467-026-75553-0"
          }
        },
        {
          "id": "M24.12",
          "titolo": "Le repliche e il costo della calibrazione",
          "da": 50,
          "a": 54,
          "letture": [
            "meas"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "A. Seif et al.",
            "url": "https://www.nature.com/articles/s41467-026-75553-0"
          }
        },
        {
          "id": "M24.13",
          "titolo": "Lo stato di Choi e i vincoli del canale",
          "da": 55,
          "a": 58,
          "letture": [
            "red"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "J. B. Altepeter et al.",
            "url": "https://arxiv.org/abs/quant-ph/0303038"
          }
        },
        {
          "id": "M24.14",
          "titolo": "La coerenza che sfugge alla base di Bell",
          "da": 59,
          "a": 61,
          "letture": [
            "phase"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "J. B. Altepeter et al.",
            "url": "https://arxiv.org/abs/quant-ph/0303038"
          }
        },
        {
          "id": "M24.15",
          "titolo": "Le quattro preparazioni della tomografia",
          "da": 62,
          "a": 66,
          "letture": [
            "rho"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "J. B. Altepeter et al.",
            "url": "https://arxiv.org/abs/quant-ph/0303038"
          }
        },
        {
          "id": "M24.16",
          "titolo": "La verosimiglianza con dati finiti",
          "da": 67,
          "a": 69,
          "letture": [
            "meas"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "M. F. Sacchi",
            "url": "https://arxiv.org/abs/quant-ph/0009104"
          }
        },
        {
          "id": "M24.17",
          "titolo": "Il massimo sul bordo della regione fisica",
          "da": 70,
          "a": 73,
          "letture": [
            "prob"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "M. F. Sacchi",
            "url": "https://arxiv.org/abs/quant-ph/0009104"
          }
        },
        {
          "id": "M24.18",
          "titolo": "Gli errori di preparazione e di misura",
          "da": 74,
          "a": 78,
          "letture": [
            "ev"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "A. Seif et al.",
            "url": "https://www.nature.com/articles/s41467-026-75553-0"
          }
        },
        {
          "id": "M24.19",
          "titolo": "Le probabilità di due frequenze candidate",
          "da": 79,
          "a": 83,
          "letture": [
            "rot"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "T. J. Evans, R. Harper, S. T. Flammia",
            "url": "https://arxiv.org/abs/1912.07636"
          }
        },
        {
          "id": "M24.20",
          "titolo": "La scelta adattiva della prossima lettura",
          "da": 84,
          "a": 89,
          "letture": [
            "meas"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "T. J. Evans, R. Harper, S. T. Flammia",
            "url": "https://arxiv.org/abs/1912.07636"
          }
        },
        {
          "id": "M24.21",
          "titolo": "L’informazione di Fisher e le interazioni",
          "da": 90,
          "a": 97,
          "letture": [
            "rot"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "T. J. Evans, R. Harper, S. T. Flammia",
            "url": "https://arxiv.org/abs/1912.07636"
          }
        },
        {
          "id": "M24.22",
          "titolo": "I criteri di confronto e gli esperimenti",
          "da": 98,
          "a": 104,
          "letture": [
            "tensor"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "J. Bowles, S. Ahmed, M. Schuld",
            "url": "https://arxiv.org/abs/2403.07059"
          }
        },
        {
          "id": "M24.23",
          "titolo": "Gli autovalori e la complessità campionaria",
          "da": 105,
          "a": 112,
          "letture": [
            "pauli"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "S. Chen, S. Zhou, A. Seif, L. Jiang",
            "url": "https://arxiv.org/abs/2108.08488"
          }
        },
        {
          "id": "M24.24",
          "titolo": "La precisione a tempo fissato",
          "da": 113,
          "a": 120,
          "letture": [
            "meas"
          ],
          "approfondimenti": [],
          "fonte": {
            "autori": "A. Seif et al.",
            "url": "https://www.nature.com/articles/s41467-026-75553-0"
          }
        }
      ],
      "titoli": [
        "Processi quantistici e vantaggio computazionale",
        "La fase perduta da una coppia di Bell",
        "Indice del modulo",
        "Il riferimento e il sistema trasmesso",
        "Il canale di fase",
        "Le due distribuzioni di lettura",
        "Mille prodotti di segni",
        "La stessa informazione con un solo qubit",
        "Le quattro operazioni di Pauli",
        "L’effetto di un errore sul segno",
        "Le probabilità di inversione",
        "I tre fattori di contrazione",
        "Due canali con la stessa risposta lungo X",
        "Esercizio 1. Due assi disponibili",
        "Soluzione 1. Il segmento dei modelli compatibili",
        "L’inversione delle tre misure locali",
        "La regione delle frequenze fisiche",
        "Un esperimento da milleduecento usi",
        "La ricostruzione dell’intera distribuzione",
        "Le fluttuazioni dei tre conteggi",
        "La precisione delle sonde locali",
        "L’intervallo ricavato dai dati",
        "La ripartizione degli usi fra le basi",
        "La ripartizione ottima nel modello locale",
        "Il guadagno della ripartizione ottima",
        "Esercizio 2. Una precisione assegnata",
        "Soluzione 2. Il costo della garanzia uniforme",
        "Una sonda entangled",
        "L’azione dei quattro operatori",
        "L’ortogonalità delle quattro uscite",
        "La decodifica nella base di Bell",
        "La frequenza dell’etichetta Z",
        "La legge congiunta delle frequenze",
        "La precisione della lettura congiunta",
        "L’informazione contenuta in una singola etichetta",
        "La precisione su un’altra quantità",
        "Il costo fisico di una prova",
        "Esercizio 3. La frequenza complessiva di errore",
        "Soluzione 3. La probabilità di almeno un errore",
        "Un errore sul riferimento",
        "Lo scambio fra categorie",
        "Il tre per cento di errori in memoria",
        "La distorsione e la dispersione",
        "Il limite delle ripetizioni",
        "L’inversione della risposta della memoria",
        "Un conteggio corretto a mano",
        "La varianza dopo l’inversione",
        "Il costo statistico della correzione",
        "La perdita di identificabilità",
        "Diecimila repliche dell’esperimento",
        "Le medie e gli errori simulati",
        "La calibrazione con un campione separato",
        "Esercizio 4. La divisione del bilancio sperimentale",
        "Soluzione 4. Le prove riservate alla memoria",
        "Lo stato di Choi normalizzato",
        "La ricostruzione dell’uscita dai blocchi",
        "La conservazione della traccia",
        "La positività completa",
        "La trasposizione come controesempio",
        "La diagonale di Bell e le coerenze",
        "Una prova che distingue i due modelli",
        "Quattro ingressi per la tomografia di processo",
        "Le colonne della matrice di trasferimento",
        "Un canale che sposta il centro",
        "Esercizio 5. La traslazione ricavata dalle uscite",
        "Soluzione 5. Una previsione fuori dal campione",
        "La verosimiglianza di un processo",
        "La stima con i vincoli fisici",
        "Un campione incompatibile con il modello",
        "La riduzione a due variabili",
        "L’equazione sul bordo",
        "Il massimo fisicamente ammissibile",
        "Il confronto fra due correzioni",
        "Gli errori di preparazione e di misura",
        "Due spiegazioni della stessa attenuazione",
        "La dipendenza dal numero di passaggi",
        "Esercizio 6. Una profondità di controllo",
        "Soluzione 6. Una previsione a due passaggi",
        "La frequenza di una rotazione ignota",
        "Le due componenti della precessione",
        "Due ipotesi per la frequenza",
        "Tre segni positivi su quattro",
        "L’aggiornamento delle probabilità",
        "Una previsione prima della nuova misura",
        "La coincidenza delle proiezioni lungo X",
        "La misura lungo Y a tempo due",
        "I due rami della decisione aggiornata",
        "La scelta adattiva dell’esperimento",
        "L’informazione attesa e il tempo di attesa",
        "Una frequenza continua e le sue repliche",
        "La fase ricavata dalle due frequenze empiriche",
        "L’informazione di Fisher per una lettura",
        "Un limite locale alla precisione",
        "La perdita di contrasto a tempi lunghi",
        "Due spin accoppiati",
        "Esercizio 7. Una previsione per lo spin di controllo",
        "Soluzione 7. Il contrasto di uno spin accoppiato",
        "Le condizioni del confronto",
        "Un classificatore per la parità",
        "Le prove comparative sui dati classici",
        "Il costo dell’uscita richiesta",
        "La memoria come risorsa di apprendimento",
        "Un processo di spostamento bosonico",
        "L’apprendimento con memoria rumorosa",
        "Le stringhe di errore su più qubit",
        "Gli autovalori del canale",
        "Una distribuzione con errori correlati",
        "L’inversione dei segni di commutazione",
        "Una lettura con n coppie di Bell",
        "Un limite di precisione simultaneo",
        "Il numero di usi e il numero di risultati",
        "Il limite per gli esperimenti senza ausiliari",
        "La durata di una singola prova",
        "Il tempo disponibile con memoria rumorosa",
        "La verifica su dati indipendenti",
        "Esercizio 8. Il tempo della calibrazione",
        "Soluzione 8. Il confronto a tempo fissato",
        "Guida alla lettura",
        "Esercizi e soluzioni",
        "Fonti e approfondimenti"
      ],
      "capitoli": [
        {
          "inizio": 2,
          "titolo": "La fase perduta da una coppia di Bell",
          "codice": "01"
        },
        {
          "inizio": 16,
          "titolo": "L’inversione delle tre misure locali",
          "codice": "02"
        },
        {
          "inizio": 28,
          "titolo": "Una sonda entangled",
          "codice": "03"
        },
        {
          "inizio": 40,
          "titolo": "Un errore sul riferimento",
          "codice": "04"
        },
        {
          "inizio": 55,
          "titolo": "Lo stato di Choi normalizzato",
          "codice": "05"
        },
        {
          "inizio": 67,
          "titolo": "La verosimiglianza di un processo",
          "codice": "06"
        },
        {
          "inizio": 79,
          "titolo": "La frequenza di una rotazione ignota",
          "codice": "07"
        },
        {
          "inizio": 98,
          "titolo": "Le condizioni del confronto",
          "codice": "08"
        }
      ],
      "parti": [
        {
          "inizio": 1,
          "titolo": "Il canale di Pauli",
          "codice": "01",
          "etichetta": "CAPITOLO 01"
        },
        {
          "inizio": 16,
          "titolo": "Le sonde locali",
          "codice": "02",
          "etichetta": "CAPITOLO 02"
        },
        {
          "inizio": 28,
          "titolo": "Le sonde di Bell",
          "codice": "03",
          "etichetta": "CAPITOLO 03"
        },
        {
          "inizio": 40,
          "titolo": "Il rumore della memoria",
          "codice": "04",
          "etichetta": "CAPITOLO 04"
        },
        {
          "inizio": 55,
          "titolo": "La tomografia di processo",
          "codice": "05",
          "etichetta": "CAPITOLO 05"
        },
        {
          "inizio": 67,
          "titolo": "La stima con vincoli",
          "codice": "06",
          "etichetta": "CAPITOLO 06"
        },
        {
          "inizio": 79,
          "titolo": "La dinamica hamiltoniana",
          "codice": "07",
          "etichetta": "CAPITOLO 07"
        },
        {
          "inizio": 98,
          "titolo": "Il vantaggio quantistico",
          "codice": "08",
          "etichetta": "CAPITOLO 08"
        }
      ],
      "titoloIndice": "Indice degli otto capitoli",
      "ultimaVoce": "Fonti e approfondimenti",
      "qml": {
        "it": "Trasmettiamo metà di una coppia nota e stimiamo la probabilità di un errore di fase. Prima di attribuire il risultato al canale occorre caratterizzare il rumore della memoria e includere nel confronto il tempo impiegato per la calibrazione.",
        "en": "When half a Bell pair passes through the channel and the reference is ideal, a hundred negative products in a thousand X measurements give a phase flip estimate of 0.10. If the memory is noisy, the time spent calibrating it can change which measurement is most precise.",
        "esperimenti": [
          {
            "id": "M24.11",
            "it": "Sonde locali e di Bell",
            "en": "Local and Bell probes"
          },
          {
            "id": "M24.20",
            "it": "Stima della frequenza",
            "en": "Frequency estimation"
          }
        ],
        "esercizi": [
          {
            "pagina": 14,
            "en": "Exercise 1. Two available axes"
          },
          {
            "pagina": 26,
            "en": "Exercise 2. A target precision"
          },
          {
            "pagina": 38,
            "en": "Exercise 3. The overall error rate"
          },
          {
            "pagina": 53,
            "en": "Exercise 4. Allocating an experimental budget"
          },
          {
            "pagina": 65,
            "en": "Exercise 5. Translation from output data"
          },
          {
            "pagina": 77,
            "en": "Exercise 6. A depth for validation"
          },
          {
            "pagina": 96,
            "en": "Exercise 7. A prediction for the control spin"
          },
          {
            "pagina": 116,
            "en": "Exercise 8. Calibration time"
          }
        ]
      }
    }
  ],
  "libri": {
    "N": {
      "sigla": "NC",
      "autori": "Michael A. Nielsen e Isaac L. Chuang",
      "titolo": "Quantum Computation and Quantum Information",
      "edizione": "10th Anniversary Edition",
      "authors": "Michael A. Nielsen and Isaac L. Chuang"
    },
    "M": {
      "sigla": "M",
      "autori": "N. David Mermin",
      "titolo": "Quantum Computer Science",
      "edizione": "An Introduction"
    },
    "H": {
      "sigla": "HR",
      "autori": "Serge Haroche e Jean-Michel Raimond",
      "titolo": "Exploring the Quantum",
      "edizione": "Atoms, Cavities and Photons",
      "authors": "Serge Haroche and Jean-Michel Raimond"
    },
    "G": {
      "sigla": "GK",
      "autori": "Christopher Gerry e Peter Knight",
      "titolo": "Introductory Quantum Optics",
      "edizione": "",
      "authors": "Christopher Gerry and Peter Knight"
    },
    "W": {
      "sigla": "W",
      "autori": "Mark M. Wilde",
      "titolo": "Quantum Information Theory",
      "edizione": "Seconda edizione, Cambridge University Press, 2017",
      "edition": "Second edition, Cambridge University Press, 2017"
    },
    "SB": {
      "sigla": "SB",
      "autori": "Shai Shalev-Shwartz e Shai Ben-David",
      "titolo": "Understanding Machine Learning",
      "edizione": "From Theory to Algorithms · Cambridge University Press, 2014",
      "authors": "Shai Shalev-Shwartz and Shai Ben-David"
    }
  },
  "letture": {
    "intro": {
      "libro": "N",
      "sezione": "1.1.1",
      "stampa": [
        2,
        12
      ]
    },
    "bits": {
      "libro": "N",
      "sezione": "1.2",
      "stampa": [
        13,
        16
      ]
    },
    "many": {
      "libro": "N",
      "sezione": "1.2.1",
      "stampa": [
        16,
        17
      ]
    },
    "one": {
      "libro": "N",
      "sezione": "1.3.1",
      "stampa": [
        17,
        20
      ]
    },
    "gate": {
      "libro": "N",
      "sezione": "1.3.2",
      "stampa": [
        20,
        22
      ]
    },
    "base": {
      "libro": "N",
      "sezione": "1.3.3",
      "stampa": [
        22,
        22
      ]
    },
    "circ": {
      "libro": "N",
      "sezione": "1.3.4",
      "stampa": [
        22,
        24
      ]
    },
    "bell": {
      "libro": "N",
      "sezione": "1.3.6",
      "stampa": [
        25,
        26
      ]
    },
    "parallel": {
      "libro": "N",
      "sezione": "1.4.2",
      "stampa": [
        30,
        32
      ]
    },
    "deu": {
      "libro": "N",
      "sezione": "1.4.3",
      "stampa": [
        32,
        34
      ]
    },
    "dj": {
      "libro": "N",
      "sezione": "1.4.4",
      "stampa": [
        34,
        36
      ]
    },
    "alg": {
      "libro": "N",
      "sezione": "2.1",
      "stampa": [
        61,
        65
      ]
    },
    "basis": {
      "libro": "N",
      "sezione": "2.1.1",
      "stampa": [
        62,
        63
      ]
    },
    "mat": {
      "libro": "N",
      "sezione": "2.1.2",
      "stampa": [
        63,
        65
      ]
    },
    "pauli": {
      "libro": "N",
      "sezione": "2.1.3",
      "stampa": [
        65,
        65
      ]
    },
    "inner": {
      "libro": "N",
      "sezione": "2.1.4",
      "stampa": [
        65,
        68
      ]
    },
    "eig": {
      "libro": "N",
      "sezione": "2.1.5",
      "stampa": [
        68,
        69
      ]
    },
    "adj": {
      "libro": "N",
      "sezione": "2.1.6",
      "stampa": [
        69,
        71
      ]
    },
    "tensor": {
      "libro": "N",
      "sezione": "2.1.7",
      "stampa": [
        71,
        75
      ]
    },
    "func": {
      "libro": "N",
      "sezione": "2.1.8",
      "stampa": [
        75,
        76
      ]
    },
    "comm": {
      "libro": "N",
      "sezione": "2.1.9",
      "stampa": [
        76,
        78
      ]
    },
    "svd": {
      "libro": "N",
      "sezione": "2.1.10",
      "stampa": [
        78,
        79
      ]
    },
    "state": {
      "libro": "N",
      "sezione": "2.2.1",
      "stampa": [
        80,
        81
      ]
    },
    "ev": {
      "libro": "N",
      "sezione": "2.2.2",
      "stampa": [
        81,
        84
      ]
    },
    "meas": {
      "libro": "N",
      "sezione": "2.2.3",
      "stampa": [
        84,
        86
      ]
    },
    "proj": {
      "libro": "N",
      "sezione": "2.2.5",
      "stampa": [
        87,
        90
      ]
    },
    "povm": {
      "libro": "N",
      "sezione": "2.2.6",
      "stampa": [
        90,
        93
      ]
    },
    "phase": {
      "libro": "N",
      "sezione": "2.2.7",
      "stampa": [
        93,
        93
      ]
    },
    "comp": {
      "libro": "N",
      "sezione": "2.2.8",
      "stampa": [
        93,
        96
      ]
    },
    "dense": {
      "libro": "N",
      "sezione": "2.3",
      "stampa": [
        97,
        98
      ]
    },
    "mix": {
      "libro": "N",
      "sezione": "2.4.1",
      "stampa": [
        99,
        101
      ]
    },
    "rho": {
      "libro": "N",
      "sezione": "2.4.2",
      "stampa": [
        101,
        105
      ]
    },
    "red": {
      "libro": "N",
      "sezione": "2.4.3",
      "stampa": [
        105,
        109
      ]
    },
    "sch": {
      "libro": "N",
      "sezione": "2.5",
      "stampa": [
        109,
        111
      ]
    },
    "cost": {
      "libro": "N",
      "sezione": "3.2.1",
      "stampa": [
        136,
        138
      ]
    },
    "land": {
      "libro": "N",
      "sezione": "3.2",
      "stampa": [
        153,
        155
      ]
    },
    "rev": {
      "libro": "N",
      "sezione": "3.2",
      "stampa": [
        155,
        160
      ]
    },
    "chern": {
      "libro": "N",
      "sezione": "3.2",
      "stampa": [
        153,
        154
      ]
    },
    "rot": {
      "libro": "N",
      "sezione": "4.2",
      "stampa": [
        174,
        177
      ]
    },
    "ctrl": {
      "libro": "N",
      "sezione": "4.3",
      "stampa": [
        177,
        185
      ]
    },
    "approx": {
      "libro": "N",
      "sezione": "4.5.3",
      "stampa": [
        194,
        198
      ]
    },
    "model": {
      "libro": "N",
      "sezione": "4.6",
      "stampa": [
        202,
        204
      ]
    },
    "four": {
      "libro": "N",
      "sezione": "5.1",
      "stampa": [
        217,
        221
      ]
    },
    "oracle": {
      "libro": "N",
      "sezione": "6.1.1",
      "stampa": [
        248,
        250
      ]
    },
    "iter": {
      "libro": "N",
      "sezione": "6.1.2",
      "stampa": [
        250,
        252
      ]
    },
    "plane": {
      "libro": "N",
      "sezione": "6.1.3",
      "stampa": [
        252,
        253
      ]
    },
    "perf": {
      "libro": "N",
      "sezione": "6.1.4",
      "stampa": [
        253,
        255
      ]
    },
    "count": {
      "libro": "N",
      "sezione": "6.3",
      "stampa": [
        261,
        263
      ]
    },
    "data": {
      "libro": "N",
      "sezione": "6.5",
      "stampa": [
        265,
        269
      ]
    },
    "optimal": {
      "libro": "N",
      "sezione": "6.6",
      "stampa": [
        269,
        271
      ]
    },
    "black": {
      "libro": "N",
      "sezione": "6.7",
      "stampa": [
        271,
        275
      ]
    },
    "req": {
      "libro": "N",
      "sezione": "7.2",
      "stampa": [
        279,
        282
      ]
    },
    "osc": {
      "libro": "N",
      "sezione": "7.3",
      "stampa": [
        283,
        286
      ]
    },
    "opt": {
      "libro": "N",
      "sezione": "7.4.1",
      "stampa": [
        287,
        290
      ]
    },
    "ion": {
      "libro": "N",
      "sezione": "7.6.1",
      "stampa": [
        309,
        317
      ]
    },
    "iongate": {
      "libro": "N",
      "sezione": "7.6.3",
      "stampa": [
        319,
        324
      ]
    },
    "devices": {
      "libro": "N",
      "sezione": "7.8",
      "stampa": [
        343,
        346
      ]
    },
    "chain": {
      "libro": "N",
      "sezione": "8.1",
      "stampa": [
        354,
        356
      ]
    },
    "env": {
      "libro": "N",
      "sezione": "8.2.2",
      "stampa": [
        357,
        360
      ]
    },
    "flip": {
      "libro": "N",
      "sezione": "8.3.3",
      "stampa": [
        376,
        378
      ]
    },
    "damp": {
      "libro": "N",
      "sezione": "8.3.6",
      "stampa": [
        383,
        386
      ]
    },
    "three": {
      "libro": "N",
      "sezione": "10.1.1",
      "stampa": [
        427,
        430
      ]
    },
    "zflip": {
      "libro": "N",
      "sezione": "10.1.2",
      "stampa": [
        430,
        432
      ]
    },
    "nine": {
      "libro": "N",
      "sezione": "10.2",
      "stampa": [
        432,
        435
      ]
    },
    "discrete": {
      "libro": "N",
      "sezione": "10.3.1",
      "stampa": [
        438,
        441
      ]
    },
    "ham": {
      "libro": "N",
      "sezione": "10.3.4",
      "stampa": [
        444,
        445
      ]
    },
    "css": {
      "libro": "N",
      "sezione": "10.4.2",
      "stampa": [
        450,
        453
      ]
    },
    "sm": {
      "libro": "N",
      "sezione": "10.5.3",
      "stampa": [
        463,
        464
      ]
    },
    "codes": {
      "libro": "N",
      "sezione": "10.5.6",
      "stampa": [
        467,
        470
      ]
    },
    "fault": {
      "libro": "N",
      "sezione": "10.6",
      "stampa": [
        474,
        482
      ]
    },
    "shannon": {
      "libro": "N",
      "sezione": "11.1",
      "stampa": [
        500,
        502
      ]
    },
    "vne": {
      "libro": "N",
      "sezione": "11.3",
      "stampa": [
        510,
        511
      ]
    },
    "pad": {
      "libro": "N",
      "sezione": "12.6.1",
      "stampa": [
        582,
        584
      ]
    },
    "priv": {
      "libro": "N",
      "sezione": "12.6.2",
      "stampa": [
        584,
        586
      ]
    },
    "qkd": {
      "libro": "N",
      "sezione": "12.6.3",
      "stampa": [
        586,
        592
      ]
    },
    "prob": {
      "libro": "N",
      "sezione": "A1",
      "stampa": [
        608,
        609
      ]
    },
    "mbit": {
      "libro": "M",
      "sezione": "1.2",
      "stampa": [
        3,
        8
      ]
    },
    "mrev": {
      "libro": "M",
      "sezione": "1.3",
      "stampa": [
        8,
        11
      ]
    },
    "mops": {
      "libro": "M",
      "sezione": "1.4",
      "stampa": [
        11,
        17
      ]
    },
    "mhad": {
      "libro": "M",
      "sezione": "1.4",
      "stampa": [
        13,
        16
      ]
    },
    "mq": {
      "libro": "M",
      "sezione": "1.5",
      "stampa": [
        17,
        19
      ]
    },
    "mug": {
      "libro": "M",
      "sezione": "1.6",
      "stampa": [
        19,
        21
      ]
    },
    "mc": {
      "libro": "M",
      "sezione": "1.7",
      "stampa": [
        21,
        23
      ]
    },
    "mb": {
      "libro": "M",
      "sezione": "1.8",
      "stampa": [
        23,
        28
      ]
    },
    "mgen": {
      "libro": "M",
      "sezione": "1.9",
      "stampa": [
        28,
        30
      ]
    },
    "mp": {
      "libro": "M",
      "sezione": "1.10",
      "stampa": [
        30,
        32
      ]
    },
    "mproc": {
      "libro": "M",
      "sezione": "2.1",
      "stampa": [
        36,
        41
      ]
    },
    "md": {
      "libro": "M",
      "sezione": "2.2",
      "stampa": [
        41,
        46
      ]
    },
    "maux": {
      "libro": "M",
      "sezione": "2.3",
      "stampa": [
        46,
        50
      ]
    },
    "mbv": {
      "libro": "M",
      "sezione": "2.4",
      "stampa": [
        50,
        54
      ]
    },
    "ms": {
      "libro": "M",
      "sezione": "2.5",
      "stampa": [
        54,
        58
      ]
    },
    "mt": {
      "libro": "M",
      "sezione": "2.6",
      "stampa": [
        58,
        62
      ]
    },
    "msearch": {
      "libro": "M",
      "sezione": "4.1",
      "stampa": [
        88,
        89
      ]
    },
    "mi": {
      "libro": "M",
      "sezione": "4.2",
      "stampa": [
        89,
        94
      ]
    },
    "mw": {
      "libro": "M",
      "sezione": "4.3",
      "stampa": [
        94,
        96
      ]
    },
    "mm": {
      "libro": "M",
      "sezione": "4.4",
      "stampa": [
        96,
        98
      ]
    },
    "mf": {
      "libro": "M",
      "sezione": "4.5",
      "stampa": [
        98,
        98
      ]
    },
    "mthree": {
      "libro": "M",
      "sezione": "5.2",
      "stampa": [
        100,
        109
      ]
    },
    "merr": {
      "libro": "M",
      "sezione": "5.3",
      "stampa": [
        109,
        113
      ]
    },
    "msyn": {
      "libro": "M",
      "sezione": "5.4",
      "stampa": [
        113,
        117
      ]
    },
    "mfive": {
      "libro": "M",
      "sezione": "5.5",
      "stampa": [
        117,
        121
      ]
    },
    "mseven": {
      "libro": "M",
      "sezione": "5.6",
      "stampa": [
        121,
        124
      ]
    },
    "mlog": {
      "libro": "M",
      "sezione": "5.7",
      "stampa": [
        124,
        127
      ]
    },
    "mse": {
      "libro": "M",
      "sezione": "5.8",
      "stampa": [
        127,
        128
      ]
    },
    "mfe": {
      "libro": "M",
      "sezione": "5.9",
      "stampa": [
        128,
        135
      ]
    },
    "mbell": {
      "libro": "M",
      "sezione": "6.1",
      "stampa": [
        136,
        137
      ]
    },
    "mkey": {
      "libro": "M",
      "sezione": "6.2",
      "stampa": [
        137,
        143
      ]
    },
    "mBB": {
      "libro": "M",
      "sezione": "6.2",
      "stampa": [
        139,
        143
      ]
    },
    "mdense": {
      "libro": "M",
      "sezione": "6.4",
      "stampa": [
        146,
        149
      ]
    },
    "ma": {
      "libro": "M",
      "sezione": "A",
      "stampa": [
        159,
        167
      ]
    },
    "maa": {
      "libro": "M",
      "sezione": "A",
      "stampa": [
        159,
        163
      ]
    },
    "matens": {
      "libro": "M",
      "sezione": "A",
      "stampa": [
        164,
        165
      ]
    },
    "maop": {
      "libro": "M",
      "sezione": "A",
      "stampa": [
        165,
        167
      ]
    },
    "mu": {
      "libro": "M",
      "sezione": "B",
      "stampa": [
        168,
        172
      ]
    },
    "mstate": {
      "libro": "M",
      "sezione": "C",
      "stampa": [
        173,
        174
      ]
    },
    "mge": {
      "libro": "M",
      "sezione": "E",
      "stampa": [
        181,
        182
      ]
    },
    "malt": {
      "libro": "M",
      "sezione": "F",
      "stampa": [
        183,
        186
      ]
    },
    "mspb": {
      "libro": "M",
      "sezione": "G",
      "stampa": [
        187,
        188
      ]
    },
    "mct": {
      "libro": "M",
      "sezione": "H",
      "stampa": [
        189,
        192
      ]
    },
    "mn": {
      "libro": "M",
      "sezione": "N",
      "stampa": [
        207,
        209
      ]
    },
    "mo": {
      "libro": "M",
      "sezione": "O",
      "stampa": [
        210,
        215
      ]
    },
    "hist": {
      "libro": "H",
      "sezione": "1.1",
      "stampa": [
        4,
        10
      ]
    },
    "exp": {
      "libro": "H",
      "sezione": "1.3",
      "stampa": [
        14,
        20
      ]
    },
    "hs": {
      "libro": "H",
      "sezione": "2.1",
      "stampa": [
        26,
        34
      ]
    },
    "hb": {
      "libro": "H",
      "sezione": "2.1",
      "stampa": [
        27,
        30
      ]
    },
    "hi": {
      "libro": "H",
      "sezione": "2.2",
      "stampa": [
        34,
        42
      ]
    },
    "he": {
      "libro": "H",
      "sezione": "2.4",
      "stampa": [
        52,
        67
      ]
    },
    "hpol": {
      "libro": "H",
      "sezione": "2.4",
      "stampa": [
        53,
        56
      ]
    },
    "hbell": {
      "libro": "H",
      "sezione": "2.4",
      "stampa": [
        61,
        66
      ]
    },
    "hdec": {
      "libro": "H",
      "sezione": "2.5",
      "stampa": [
        71,
        80
      ]
    },
    "hkey": {
      "libro": "H",
      "sezione": "2.6",
      "stampa": [
        84,
        87
      ]
    },
    "hlog": {
      "libro": "H",
      "sezione": "2.6",
      "stampa": [
        91,
        94
      ]
    },
    "mzi": {
      "libro": "H",
      "sezione": "3.2",
      "stampa": [
        135,
        139
      ]
    },
    "spin": {
      "libro": "H",
      "sezione": "3.3",
      "stampa": [
        143,
        151
      ]
    },
    "pulse": {
      "libro": "H",
      "sezione": "3.3",
      "stampa": [
        146,
        150
      ]
    },
    "hopen": {
      "libro": "H",
      "sezione": "4.1",
      "stampa": [
        165,
        173
      ]
    },
    "ryd": {
      "libro": "H",
      "sezione": "5.2",
      "stampa": [
        251,
        257
      ]
    },
    "which": {
      "libro": "H",
      "sezione": "6.1",
      "stampa": [
        299,
        312
      ]
    },
    "hcats": {
      "libro": "H",
      "sezione": "7.5",
      "stampa": [
        405,
        429
      ]
    },
    "hion": {
      "libro": "H",
      "sezione": "8.1",
      "stampa": [
        446,
        470
      ]
    },
    "haddr": {
      "libro": "H",
      "sezione": "8.4",
      "stampa": [
        489,
        500
      ]
    },
    "hcoll": {
      "libro": "H",
      "sezione": "8.5",
      "stampa": [
        501,
        512
      ]
    },
    "gl": {
      "libro": "G",
      "sezione": "1.2",
      "stampa": [
        2,
        7
      ]
    },
    "field": {
      "libro": "G",
      "sezione": "2.1",
      "stampa": [
        10,
        15
      ]
    },
    "poiss": {
      "libro": "G",
      "sezione": "3.1",
      "stampa": [
        44,
        47
      ]
    },
    "wave": {
      "libro": "G",
      "sezione": "3.3",
      "stampa": [
        50,
        52
      ]
    },
    "grabi": {
      "libro": "G",
      "sezione": "4.2",
      "stampa": [
        76,
        82
      ]
    },
    "coh": {
      "libro": "G",
      "sezione": "5.1",
      "stampa": [
        115,
        120
      ]
    },
    "qcoh": {
      "libro": "G",
      "sezione": "5.2",
      "stampa": [
        120,
        124
      ]
    },
    "young": {
      "libro": "G",
      "sezione": "5.3",
      "stampa": [
        124,
        127
      ]
    },
    "rate": {
      "libro": "G",
      "sezione": "5.4",
      "stampa": [
        127,
        133
      ]
    },
    "single": {
      "libro": "G",
      "sezione": "6.1",
      "stampa": [
        135,
        137
      ]
    },
    "int": {
      "libro": "G",
      "sezione": "6.3",
      "stampa": [
        143,
        144
      ]
    },
    "gdec": {
      "libro": "G",
      "sezione": "8.5",
      "stampa": [
        207,
        208
      ]
    },
    "down": {
      "libro": "G",
      "sezione": "9.1",
      "stampa": [
        214,
        217
      ]
    },
    "hom": {
      "libro": "G",
      "sezione": "9.2",
      "stampa": [
        217,
        219
      ]
    },
    "erase": {
      "libro": "G",
      "sezione": "9.3",
      "stampa": [
        219,
        222
      ]
    },
    "gbell": {
      "libro": "G",
      "sezione": "9.6",
      "stampa": [
        226,
        232
      ]
    },
    "gion": {
      "libro": "G",
      "sezione": "10.7",
      "stampa": [
        255,
        258
      ]
    },
    "gBB": {
      "libro": "G",
      "sezione": "11.8.2",
      "stampa": [
        277,
        279
      ]
    },
    "gek": {
      "libro": "G",
      "sezione": "11.8.4",
      "stampa": [
        280,
        281
      ]
    },
    "gg": {
      "libro": "G",
      "sezione": "11.10",
      "stampa": [
        281,
        286
      ]
    },
    "gd": {
      "libro": "G",
      "sezione": "11.10",
      "stampa": [
        285,
        286
      ]
    },
    "grho": {
      "libro": "G",
      "sezione": "A.1",
      "stampa": [
        294,
        297
      ]
    },
    "gb": {
      "libro": "G",
      "sezione": "A.2",
      "stampa": [
        297,
        298
      ]
    },
    "ge": {
      "libro": "G",
      "sezione": "A.3",
      "stampa": [
        298,
        299
      ]
    },
    "gs": {
      "libro": "G",
      "sezione": "A.4",
      "stampa": [
        299,
        301
      ]
    },
    "gv": {
      "libro": "G",
      "sezione": "A.5",
      "stampa": [
        301,
        302
      ]
    },
    "gmeas": {
      "libro": "G",
      "sezione": "B",
      "stampa": [
        304,
        307
      ]
    },
    "nonlin": {
      "libro": "G",
      "sezione": "D",
      "stampa": [
        312,
        313
      ]
    },
    "w4.1": {
      "libro": "W",
      "sezione": "4.1",
      "stampa": [
        102,
        113
      ]
    },
    "w4.2": {
      "libro": "W",
      "sezione": "4.2",
      "stampa": [
        114,
        116
      ]
    },
    "w4.4": {
      "libro": "W",
      "sezione": "4.4",
      "stampa": [
        129,
        140
      ]
    },
    "w4.7": {
      "libro": "W",
      "sezione": "4.7",
      "stampa": [
        154,
        161
      ]
    },
    "w5.1": {
      "libro": "W",
      "sezione": "5.1",
      "stampa": [
        165,
        167
      ]
    },
    "w5.3": {
      "libro": "W",
      "sezione": "5.3",
      "stampa": [
        179,
        180
      ]
    },
    "w9.1": {
      "libro": "W",
      "sezione": "9.1",
      "stampa": [
        230,
        242
      ]
    },
    "w9.2": {
      "libro": "W",
      "sezione": "9.2",
      "stampa": [
        243,
        252
      ]
    },
    "w9.3": {
      "libro": "W",
      "sezione": "9.3",
      "stampa": [
        253,
        257
      ]
    },
    "w9.4": {
      "libro": "W",
      "sezione": "9.4",
      "stampa": [
        257,
        260
      ]
    },
    "w9.6": {
      "libro": "W",
      "sezione": "9.6",
      "stampa": [
        265,
        266
      ]
    },
    "w10.4": {
      "libro": "W",
      "sezione": "10.4",
      "stampa": [
        275,
        276
      ]
    },
    "w11.1": {
      "libro": "W",
      "sezione": "11.1",
      "stampa": [
        301,
        305
      ]
    },
    "w13.3": {
      "libro": "W",
      "sezione": "13.3",
      "stampa": [
        383,
        388
      ]
    },
    "w18.2": {
      "libro": "W",
      "sezione": "18.2",
      "stampa": [
        508,
        512
      ]
    },
    "w4.3": {
      "libro": "W",
      "sezione": "4.3",
      "stampa": [
        117,
        129
      ]
    },
    "w5.2": {
      "libro": "W",
      "sezione": "5.2",
      "stampa": [
        168,
        179
      ]
    },
    "w5.4": {
      "libro": "W",
      "sezione": "5.4",
      "stampa": [
        180,
        181
      ]
    },
    "w9.5": {
      "libro": "W",
      "sezione": "9.5",
      "stampa": [
        260,
        265
      ]
    },
    "w10.1": {
      "libro": "W",
      "sezione": "10.1",
      "stampa": [
        268,
        273
      ]
    },
    "w10.2": {
      "libro": "W",
      "sezione": "10.2",
      "stampa": [
        273,
        274
      ]
    },
    "w10.3": {
      "libro": "W",
      "sezione": "10.3",
      "stampa": [
        274,
        275
      ]
    },
    "w10.5": {
      "libro": "W",
      "sezione": "10.5",
      "stampa": [
        276,
        278
      ]
    },
    "w10.6": {
      "libro": "W",
      "sezione": "10.6",
      "stampa": [
        278,
        279
      ]
    },
    "w10.7": {
      "libro": "W",
      "sezione": "10.7",
      "stampa": [
        279,
        291
      ]
    },
    "w10.8": {
      "libro": "W",
      "sezione": "10.8",
      "stampa": [
        291,
        297
      ]
    },
    "w10.9": {
      "libro": "W",
      "sezione": "10.9",
      "stampa": [
        297,
        299
      ]
    },
    "w11.2": {
      "libro": "W",
      "sezione": "11.2",
      "stampa": [
        306,
        309
      ]
    },
    "w11.3": {
      "libro": "W",
      "sezione": "11.3",
      "stampa": [
        309,
        311
      ]
    },
    "w11.4": {
      "libro": "W",
      "sezione": "11.4",
      "stampa": [
        311,
        313
      ]
    },
    "w11.5": {
      "libro": "W",
      "sezione": "11.5",
      "stampa": [
        313,
        315
      ]
    },
    "w11.6": {
      "libro": "W",
      "sezione": "11.6",
      "stampa": [
        315,
        318
      ]
    },
    "w11.7": {
      "libro": "W",
      "sezione": "11.7",
      "stampa": [
        318,
        321
      ]
    },
    "w11.8": {
      "libro": "W",
      "sezione": "11.8",
      "stampa": [
        321,
        327
      ]
    },
    "w11.9": {
      "libro": "W",
      "sezione": "11.9",
      "stampa": [
        327,
        339
      ]
    },
    "w11.10": {
      "libro": "W",
      "sezione": "11.10",
      "stampa": [
        339,
        345
      ]
    },
    "w12.1": {
      "libro": "W",
      "sezione": "12.1",
      "stampa": [
        347,
        348
      ]
    },
    "w12.3": {
      "libro": "W",
      "sezione": "12.3",
      "stampa": [
        353,
        355
      ]
    },
    "w12.6": {
      "libro": "W",
      "sezione": "12.6",
      "stampa": [
        362,
        366
      ]
    },
    "w13.5": {
      "libro": "W",
      "sezione": "13.5",
      "stampa": [
        393,
        398
      ]
    },
    "w2.1": {
      "libro": "W",
      "sezione": "2.1",
      "stampa": [
        26,
        35
      ]
    },
    "w14.1": {
      "libro": "W",
      "sezione": "14.1",
      "stampa": [
        407,
        408
      ]
    },
    "w14.2": {
      "libro": "W",
      "sezione": "14.2",
      "stampa": [
        408,
        410
      ]
    },
    "w14.3": {
      "libro": "W",
      "sezione": "14.3",
      "stampa": [
        410,
        412
      ]
    },
    "w14.4": {
      "libro": "W",
      "sezione": "14.4",
      "stampa": [
        412,
        414
      ]
    },
    "w14.7": {
      "libro": "W",
      "sezione": "14.7",
      "stampa": [
        420,
        429
      ]
    },
    "w15.1": {
      "libro": "W",
      "sezione": "15.1",
      "stampa": [
        444,
        454
      ]
    },
    "w15.3": {
      "libro": "W",
      "sezione": "15.3",
      "stampa": [
        464,
        466
      ]
    },
    "w18.1": {
      "libro": "W",
      "sezione": "18.1",
      "stampa": [
        506,
        508
      ]
    },
    "w18.3": {
      "libro": "W",
      "sezione": "18.3",
      "stampa": [
        512,
        513
      ]
    },
    "w18.4": {
      "libro": "W",
      "sezione": "18.4",
      "stampa": [
        513,
        515
      ]
    },
    "w6.1": {
      "libro": "W",
      "sezione": "6.1",
      "stampa": [
        186,
        188
      ]
    },
    "w6.2": {
      "libro": "W",
      "sezione": "6.2",
      "stampa": [
        188,
        197
      ]
    },
    "w6.3": {
      "libro": "W",
      "sezione": "6.3",
      "stampa": [
        197,
        199
      ]
    },
    "w7.1": {
      "libro": "W",
      "sezione": "7.1",
      "stampa": [
        208,
        210
      ]
    },
    "w7.3": {
      "libro": "W",
      "sezione": "7.3",
      "stampa": [
        211,
        213
      ]
    },
    "w7.4": {
      "libro": "W",
      "sezione": "7.4",
      "stampa": [
        213,
        215
      ]
    },
    "w7.5": {
      "libro": "W",
      "sezione": "7.5",
      "stampa": [
        215,
        216
      ]
    },
    "w8.1": {
      "libro": "W",
      "sezione": "8.1",
      "stampa": [
        217,
        221
      ]
    },
    "w19.1": {
      "libro": "W",
      "sezione": "19.1",
      "stampa": [
        519,
        522
      ]
    },
    "w19.2": {
      "libro": "W",
      "sezione": "19.2",
      "stampa": [
        522,
        524
      ]
    },
    "w19.3": {
      "libro": "W",
      "sezione": "19.3",
      "stampa": [
        524,
        525
      ]
    },
    "w19.4": {
      "libro": "W",
      "sezione": "19.4",
      "stampa": [
        525,
        535
      ]
    },
    "w22.3": {
      "libro": "W",
      "sezione": "22.3",
      "stampa": [
        607,
        610
      ]
    },
    "w13.1": {
      "libro": "W",
      "sezione": "13.1",
      "stampa": [
        372,
        379
      ]
    },
    "w13.4": {
      "libro": "W",
      "sezione": "13.4",
      "stampa": [
        389,
        393
      ]
    },
    "w15.2": {
      "libro": "W",
      "sezione": "15.2",
      "stampa": [
        454,
        464
      ]
    },
    "w16.1": {
      "libro": "W",
      "sezione": "16.1",
      "stampa": [
        468,
        468
      ]
    },
    "w16.2": {
      "libro": "W",
      "sezione": "16.2",
      "stampa": [
        468,
        471
      ]
    },
    "w16.3": {
      "libro": "W",
      "sezione": "16.3",
      "stampa": [
        471,
        472
      ]
    },
    "w16.4": {
      "libro": "W",
      "sezione": "16.4",
      "stampa": [
        472,
        478
      ]
    },
    "w16.5": {
      "libro": "W",
      "sezione": "16.5",
      "stampa": [
        478,
        480
      ]
    },
    "w20.1": {
      "libro": "W",
      "sezione": "20.1",
      "stampa": [
        543,
        546
      ]
    },
    "w20.2": {
      "libro": "W",
      "sezione": "20.2",
      "stampa": [
        546,
        548
      ]
    },
    "w20.3": {
      "libro": "W",
      "sezione": "20.3",
      "stampa": [
        548,
        556
      ]
    },
    "w20.4": {
      "libro": "W",
      "sezione": "20.4",
      "stampa": [
        556,
        565
      ]
    },
    "w20.5": {
      "libro": "W",
      "sezione": "20.5",
      "stampa": [
        565,
        568
      ]
    },
    "w21.1": {
      "libro": "W",
      "sezione": "21.1",
      "stampa": [
        573,
        574
      ]
    },
    "w21.2": {
      "libro": "W",
      "sezione": "21.2",
      "stampa": [
        574,
        577
      ]
    },
    "w21.3": {
      "libro": "W",
      "sezione": "21.3",
      "stampa": [
        577,
        578
      ]
    },
    "w21.4": {
      "libro": "W",
      "sezione": "21.4",
      "stampa": [
        578,
        586
      ]
    },
    "w21.5": {
      "libro": "W",
      "sezione": "21.5",
      "stampa": [
        586,
        592
      ]
    },
    "w21.6": {
      "libro": "W",
      "sezione": "21.6",
      "stampa": [
        592,
        597
      ]
    },
    "w24.7": {
      "libro": "W",
      "sezione": "24.7",
      "stampa": [
        662,
        666
      ]
    },
    "w13.2": {
      "libro": "W",
      "sezione": "13.2",
      "stampa": [
        379,
        383
      ]
    },
    "w13.6": {
      "libro": "W",
      "sezione": "13.6",
      "stampa": [
        398,
        404
      ]
    },
    "w17.1": {
      "libro": "W",
      "sezione": "17.1",
      "stampa": [
        487,
        489
      ]
    },
    "w17.2": {
      "libro": "W",
      "sezione": "17.2",
      "stampa": [
        489,
        491
      ]
    },
    "w17.3": {
      "libro": "W",
      "sezione": "17.3",
      "stampa": [
        491,
        495
      ]
    },
    "w17.4": {
      "libro": "W",
      "sezione": "17.4",
      "stampa": [
        495,
        501
      ]
    },
    "w23.1": {
      "libro": "W",
      "sezione": "23.1",
      "stampa": [
        625,
        627
      ]
    },
    "w23.2": {
      "libro": "W",
      "sezione": "23.2",
      "stampa": [
        627,
        628
      ]
    },
    "w23.3": {
      "libro": "W",
      "sezione": "23.3",
      "stampa": [
        628,
        636
      ]
    },
    "w23.4": {
      "libro": "W",
      "sezione": "23.4",
      "stampa": [
        636,
        638
      ]
    },
    "w23.5": {
      "libro": "W",
      "sezione": "23.5",
      "stampa": [
        638,
        641
      ]
    },
    "w24.1": {
      "libro": "W",
      "sezione": "24.1",
      "stampa": [
        643,
        645
      ]
    },
    "w24.2": {
      "libro": "W",
      "sezione": "24.2",
      "stampa": [
        645,
        646
      ]
    },
    "w24.3": {
      "libro": "W",
      "sezione": "24.3",
      "stampa": [
        646,
        647
      ]
    },
    "w24.4": {
      "libro": "W",
      "sezione": "24.4",
      "stampa": [
        647,
        654
      ]
    },
    "w24.5": {
      "libro": "W",
      "sezione": "24.5",
      "stampa": [
        654,
        656
      ]
    },
    "w24.6": {
      "libro": "W",
      "sezione": "24.6",
      "stampa": [
        656,
        662
      ]
    },
    "w24.8": {
      "libro": "W",
      "sezione": "24.8",
      "stampa": [
        666,
        673
      ]
    },
    "w25.1": {
      "libro": "W",
      "sezione": "25.1",
      "stampa": [
        680,
        682
      ]
    },
    "w8.2": {
      "libro": "W",
      "sezione": "8.2",
      "stampa": [
        221,
        222
      ]
    },
    "w8.3": {
      "libro": "W",
      "sezione": "8.3",
      "stampa": [
        222,
        226
      ]
    },
    "w22.1": {
      "libro": "W",
      "sezione": "22.1",
      "stampa": [
        601,
        606
      ]
    },
    "w22.2": {
      "libro": "W",
      "sezione": "22.2",
      "stampa": [
        606,
        607
      ]
    },
    "w22.4": {
      "libro": "W",
      "sezione": "22.4",
      "stampa": [
        610,
        614
      ]
    },
    "w22.5": {
      "libro": "W",
      "sezione": "22.5",
      "stampa": [
        614,
        622
      ]
    },
    "w25.2": {
      "libro": "W",
      "sezione": "25.2",
      "stampa": [
        682,
        687
      ]
    },
    "w25.3": {
      "libro": "W",
      "sezione": "25.3",
      "stampa": [
        687,
        688
      ]
    },
    "w25.4": {
      "libro": "W",
      "sezione": "25.4",
      "stampa": [
        688,
        699
      ]
    },
    "w25.5": {
      "libro": "W",
      "sezione": "25.5",
      "stampa": [
        699,
        715
      ]
    },
    "w26.1": {
      "libro": "W",
      "sezione": "26.1",
      "stampa": [
        718,
        718
      ]
    },
    "w26.2": {
      "libro": "W",
      "sezione": "26.2",
      "stampa": [
        718,
        719
      ]
    },
    "w26.3": {
      "libro": "W",
      "sezione": "26.3",
      "stampa": [
        719,
        722
      ]
    },
    "sb2.1": {
      "libro": "SB",
      "sezione": "2.1",
      "stampa": [
        33,
        35
      ]
    },
    "sb2.2": {
      "libro": "SB",
      "sezione": "2.2",
      "stampa": [
        35,
        36
      ]
    },
    "sb2.3": {
      "libro": "SB",
      "sezione": "2.3",
      "stampa": [
        36,
        40
      ]
    },
    "sb3.2": {
      "libro": "SB",
      "sezione": "3.2",
      "stampa": [
        44,
        49
      ]
    },
    "sb4.2": {
      "libro": "SB",
      "sezione": "4.2",
      "stampa": [
        55,
        58
      ]
    },
    "sb6.2": {
      "libro": "SB",
      "sezione": "6.2",
      "stampa": [
        68,
        70
      ]
    },
    "sb9.1": {
      "libro": "SB",
      "sezione": "9.1",
      "stampa": [
        118,
        122
      ]
    },
    "sb9.2": {
      "libro": "SB",
      "sezione": "9.2",
      "stampa": [
        123,
        125
      ]
    },
    "sb9.3": {
      "libro": "SB",
      "sezione": "9.3",
      "stampa": [
        126,
        127
      ]
    },
    "sb13": {
      "libro": "SB",
      "sezione": "13",
      "stampa": [
        171,
        183
      ]
    }
  },
  "esercizi": [
    {
      "id": "G01",
      "titolo": "Porte e probabilità",
      "testo": "Laboratorio/QK/QK15_Problemi_e_Soluzioni_COMPLETO/QK15_Pacchetto_Problemi_e_Soluzioni/Problemi/PDF/G01.pdf",
      "soluzione": "Laboratorio/QK/QK15_Problemi_e_Soluzioni_COMPLETO/QK15_Pacchetto_Problemi_e_Soluzioni/Soluzioni/PDF/G01_soluzione.pdf",
      "paginaProblema": 4,
      "paginaSoluzione": 4,
      "en": "Gates and probabilities",
      "problemPDF": "Slide/QK15/A4/G01_en.pdf",
      "solutionPDF": "Slide/QK15/A4/G01_solution_en.pdf",
      "problemNotebook": "Slide/QK15/Notebooks_EN/G01_en.ipynb",
      "solutionNotebook": "Slide/QK15/Notebooks_EN/G01_solution_en.ipynb"
    },
    {
      "id": "G02",
      "titolo": "CNOT e stato di Bell",
      "testo": "Laboratorio/QK/QK15_Problemi_e_Soluzioni_COMPLETO/QK15_Pacchetto_Problemi_e_Soluzioni/Problemi/PDF/G02.pdf",
      "soluzione": "Laboratorio/QK/QK15_Problemi_e_Soluzioni_COMPLETO/QK15_Pacchetto_Problemi_e_Soluzioni/Soluzioni/PDF/G02_soluzione.pdf",
      "paginaProblema": 7,
      "paginaSoluzione": 8,
      "en": "CNOT and the Bell state",
      "problemPDF": "Slide/QK15/A4/G02_en.pdf",
      "solutionPDF": "Slide/QK15/A4/G02_solution_en.pdf",
      "problemNotebook": "Slide/QK15/Notebooks_EN/G02_en.ipynb",
      "solutionNotebook": "Slide/QK15/Notebooks_EN/G02_solution_en.ipynb"
    },
    {
      "id": "G03",
      "titolo": "Calcolo reversibile e ripristino",
      "testo": "Laboratorio/QK/QK15_Problemi_e_Soluzioni_COMPLETO/QK15_Pacchetto_Problemi_e_Soluzioni/Problemi/PDF/G03.pdf",
      "soluzione": "Laboratorio/QK/QK15_Problemi_e_Soluzioni_COMPLETO/QK15_Pacchetto_Problemi_e_Soluzioni/Soluzioni/PDF/G03_soluzione.pdf",
      "paginaProblema": 10,
      "paginaSoluzione": 12,
      "en": "Reversible computation and uncomputation",
      "problemPDF": "Slide/QK15/A4/G03_en.pdf",
      "solutionPDF": "Slide/QK15/A4/G03_solution_en.pdf",
      "problemNotebook": "Slide/QK15/Notebooks_EN/G03_en.ipynb",
      "solutionNotebook": "Slide/QK15/Notebooks_EN/G03_solution_en.ipynb"
    },
    {
      "id": "G04",
      "titolo": "Deutsch e Deutsch–Jozsa",
      "testo": "Laboratorio/QK/QK15_Problemi_e_Soluzioni_COMPLETO/QK15_Pacchetto_Problemi_e_Soluzioni/Problemi/PDF/G04.pdf",
      "soluzione": "Laboratorio/QK/QK15_Problemi_e_Soluzioni_COMPLETO/QK15_Pacchetto_Problemi_e_Soluzioni/Soluzioni/PDF/G04_soluzione.pdf",
      "paginaProblema": 13,
      "paginaSoluzione": 16,
      "en": "Deutsch and Deutsch–Jozsa",
      "problemPDF": "Slide/QK15/A4/G04_en.pdf",
      "solutionPDF": "Slide/QK15/A4/G04_solution_en.pdf",
      "problemNotebook": "Slide/QK15/Notebooks_EN/G04_en.ipynb",
      "solutionNotebook": "Slide/QK15/Notebooks_EN/G04_solution_en.ipynb"
    },
    {
      "id": "G05",
      "titolo": "Stringhe e vincoli binari",
      "testo": "Laboratorio/QK/QK15_Problemi_e_Soluzioni_COMPLETO/QK15_Pacchetto_Problemi_e_Soluzioni/Problemi/PDF/G05.pdf",
      "soluzione": "Laboratorio/QK/QK15_Problemi_e_Soluzioni_COMPLETO/QK15_Pacchetto_Problemi_e_Soluzioni/Soluzioni/PDF/G05_soluzione.pdf",
      "paginaProblema": 16,
      "paginaSoluzione": 19,
      "en": "Strings and binary constraints",
      "problemPDF": "Slide/QK15/A4/G05_en.pdf",
      "solutionPDF": "Slide/QK15/A4/G05_solution_en.pdf",
      "problemNotebook": "Slide/QK15/Notebooks_EN/G05_en.ipynb",
      "solutionNotebook": "Slide/QK15/Notebooks_EN/G05_solution_en.ipynb"
    },
    {
      "id": "L01",
      "titolo": "Ordine delle porte",
      "testo": "Laboratorio/QK/QK15_Problemi_e_Soluzioni_COMPLETO/QK15_Pacchetto_Problemi_e_Soluzioni/Problemi/PDF/L01.pdf",
      "soluzione": "Laboratorio/QK/QK15_Problemi_e_Soluzioni_COMPLETO/QK15_Pacchetto_Problemi_e_Soluzioni/Soluzioni/PDF/L01_soluzione.pdf",
      "paginaProblema": 19,
      "paginaSoluzione": 22,
      "en": "Gate order",
      "problemPDF": "Slide/QK15/A4/L01_en.pdf",
      "solutionPDF": "Slide/QK15/A4/L01_solution_en.pdf",
      "problemNotebook": "Slide/QK15/Notebooks_EN/L01_en.ipynb",
      "solutionNotebook": "Slide/QK15/Notebooks_EN/L01_solution_en.ipynb"
    },
    {
      "id": "L02",
      "titolo": "Interferometro a fase variabile",
      "testo": "Laboratorio/QK/QK15_Problemi_e_Soluzioni_COMPLETO/QK15_Pacchetto_Problemi_e_Soluzioni/Problemi/PDF/L02.pdf",
      "soluzione": "Laboratorio/QK/QK15_Problemi_e_Soluzioni_COMPLETO/QK15_Pacchetto_Problemi_e_Soluzioni/Soluzioni/PDF/L02_soluzione.pdf",
      "paginaProblema": 22,
      "paginaSoluzione": 25,
      "en": "A variable-phase interferometer",
      "problemPDF": "Slide/QK15/A4/L02_en.pdf",
      "solutionPDF": "Slide/QK15/A4/L02_solution_en.pdf",
      "problemNotebook": "Slide/QK15/Notebooks_EN/L02_en.ipynb",
      "solutionNotebook": "Slide/QK15/Notebooks_EN/L02_solution_en.ipynb"
    },
    {
      "id": "L03",
      "titolo": "CNOT e correlazioni",
      "testo": "Laboratorio/QK/QK15_Problemi_e_Soluzioni_COMPLETO/QK15_Pacchetto_Problemi_e_Soluzioni/Problemi/PDF/L03.pdf",
      "soluzione": "Laboratorio/QK/QK15_Problemi_e_Soluzioni_COMPLETO/QK15_Pacchetto_Problemi_e_Soluzioni/Soluzioni/PDF/L03_soluzione.pdf",
      "paginaProblema": 25,
      "paginaSoluzione": 28,
      "en": "CNOT and correlations",
      "problemPDF": "Slide/QK15/A4/L03_en.pdf",
      "solutionPDF": "Slide/QK15/A4/L03_solution_en.pdf",
      "problemNotebook": "Slide/QK15/Notebooks_EN/L03_en.ipynb",
      "solutionNotebook": "Slide/QK15/Notebooks_EN/L03_solution_en.ipynb"
    },
    {
      "id": "L04",
      "titolo": "Fase e cancellazione degli ausiliari",
      "testo": "Laboratorio/QK/QK15_Problemi_e_Soluzioni_COMPLETO/QK15_Pacchetto_Problemi_e_Soluzioni/Problemi/PDF/L04.pdf",
      "soluzione": "Laboratorio/QK/QK15_Problemi_e_Soluzioni_COMPLETO/QK15_Pacchetto_Problemi_e_Soluzioni/Soluzioni/PDF/L04_soluzione.pdf",
      "paginaProblema": 28,
      "paginaSoluzione": 31,
      "en": "Phase and ancilla uncomputation",
      "problemPDF": "Slide/QK15/A4/L04_en.pdf",
      "solutionPDF": "Slide/QK15/A4/L04_solution_en.pdf",
      "problemNotebook": "Slide/QK15/Notebooks_EN/L04_en.ipynb",
      "solutionNotebook": "Slide/QK15/Notebooks_EN/L04_solution_en.ipynb"
    },
    {
      "id": "L05",
      "titolo": "Compilazione, costo ed equivalenza",
      "testo": "Laboratorio/QK/QK15_Problemi_e_Soluzioni_COMPLETO/QK15_Pacchetto_Problemi_e_Soluzioni/Problemi/PDF/L05.pdf",
      "soluzione": "Laboratorio/QK/QK15_Problemi_e_Soluzioni_COMPLETO/QK15_Pacchetto_Problemi_e_Soluzioni/Soluzioni/PDF/L05_soluzione.pdf",
      "paginaProblema": 31,
      "paginaSoluzione": 35,
      "en": "Compilation, cost and equivalence",
      "problemPDF": "Slide/QK15/A4/L05_en.pdf",
      "solutionPDF": "Slide/QK15/A4/L05_solution_en.pdf",
      "problemNotebook": "Slide/QK15/Notebooks_EN/L05_en.ipynb",
      "solutionNotebook": "Slide/QK15/Notebooks_EN/L05_solution_en.ipynb"
    },
    {
      "id": "L06",
      "titolo": "I quattro oracoli di Deutsch",
      "testo": "Laboratorio/QK/QK15_Problemi_e_Soluzioni_COMPLETO/QK15_Pacchetto_Problemi_e_Soluzioni/Problemi/PDF/L06.pdf",
      "soluzione": "Laboratorio/QK/QK15_Problemi_e_Soluzioni_COMPLETO/QK15_Pacchetto_Problemi_e_Soluzioni/Soluzioni/PDF/L06_soluzione.pdf",
      "paginaProblema": 34,
      "paginaSoluzione": 39,
      "en": "The four Deutsch oracles",
      "problemPDF": "Slide/QK15/A4/L06_en.pdf",
      "solutionPDF": "Slide/QK15/A4/L06_solution_en.pdf",
      "problemNotebook": "Slide/QK15/Notebooks_EN/L06_en.ipynb",
      "solutionNotebook": "Slide/QK15/Notebooks_EN/L06_solution_en.ipynb"
    },
    {
      "id": "L07",
      "titolo": "Deutsch–Jozsa, due famiglie",
      "testo": "Laboratorio/QK/QK15_Problemi_e_Soluzioni_COMPLETO/QK15_Pacchetto_Problemi_e_Soluzioni/Problemi/PDF/L07.pdf",
      "soluzione": "Laboratorio/QK/QK15_Problemi_e_Soluzioni_COMPLETO/QK15_Pacchetto_Problemi_e_Soluzioni/Soluzioni/PDF/L07_soluzione.pdf",
      "paginaProblema": 37,
      "paginaSoluzione": 42,
      "en": "Two families of Deutsch–Jozsa circuits",
      "problemPDF": "Slide/QK15/A4/L07_en.pdf",
      "solutionPDF": "Slide/QK15/A4/L07_solution_en.pdf",
      "problemNotebook": "Slide/QK15/Notebooks_EN/L07_en.ipynb",
      "solutionNotebook": "Slide/QK15/Notebooks_EN/L07_solution_en.ipynb"
    },
    {
      "id": "L08",
      "titolo": "Bernstein–Vazirani",
      "testo": "Laboratorio/QK/QK15_Problemi_e_Soluzioni_COMPLETO/QK15_Pacchetto_Problemi_e_Soluzioni/Problemi/PDF/L08.pdf",
      "soluzione": "Laboratorio/QK/QK15_Problemi_e_Soluzioni_COMPLETO/QK15_Pacchetto_Problemi_e_Soluzioni/Soluzioni/PDF/L08_soluzione.pdf",
      "paginaProblema": 40,
      "paginaSoluzione": 45,
      "en": "Bernstein–Vazirani",
      "problemPDF": "Slide/QK15/A4/L08_en.pdf",
      "solutionPDF": "Slide/QK15/A4/L08_solution_en.pdf",
      "problemNotebook": "Slide/QK15/Notebooks_EN/L08_en.ipynb",
      "solutionNotebook": "Slide/QK15/Notebooks_EN/L08_solution_en.ipynb"
    },
    {
      "id": "L09",
      "titolo": "Simon a due bit",
      "testo": "Laboratorio/QK/QK15_Problemi_e_Soluzioni_COMPLETO/QK15_Pacchetto_Problemi_e_Soluzioni/Problemi/PDF/L09.pdf",
      "soluzione": "Laboratorio/QK/QK15_Problemi_e_Soluzioni_COMPLETO/QK15_Pacchetto_Problemi_e_Soluzioni/Soluzioni/PDF/L09_soluzione.pdf",
      "paginaProblema": 43,
      "paginaSoluzione": 48,
      "en": "Simon on two bits",
      "problemPDF": "Slide/QK15/A4/L09_en.pdf",
      "solutionPDF": "Slide/QK15/A4/L09_solution_en.pdf",
      "problemNotebook": "Slide/QK15/Notebooks_EN/L09_en.ipynb",
      "solutionNotebook": "Slide/QK15/Notebooks_EN/L09_solution_en.ipynb"
    },
    {
      "id": "L10",
      "titolo": "Simon a tre bit e rango",
      "testo": "Laboratorio/QK/QK15_Problemi_e_Soluzioni_COMPLETO/QK15_Pacchetto_Problemi_e_Soluzioni/Problemi/PDF/L10.pdf",
      "soluzione": "Laboratorio/QK/QK15_Problemi_e_Soluzioni_COMPLETO/QK15_Pacchetto_Problemi_e_Soluzioni/Soluzioni/PDF/L10_soluzione.pdf",
      "paginaProblema": 46,
      "paginaSoluzione": 51,
      "en": "Three-bit Simon and rank",
      "problemPDF": "Slide/QK15/A4/L10_en.pdf",
      "solutionPDF": "Slide/QK15/A4/L10_solution_en.pdf",
      "problemNotebook": "Slide/QK15/Notebooks_EN/L10_en.ipynb",
      "solutionNotebook": "Slide/QK15/Notebooks_EN/L10_solution_en.ipynb"
    }
  ],
  "guide": [
    {
      "titolo": "LAB 01 – Setup, NumPy e convenzioni operative",
      "pdf": "Slide/Lab_01/Lab_01.pdf",
      "tex": "Sorgenti/Lab_01.tex",
      "lingua": "it"
    },
    {
      "titolo": "LAB 01 – Setup, NumPy, and operational conventions (EN)",
      "pdf": "Slide/Lab_01/Lab_01_en.pdf",
      "tex": "Sorgenti/Lab_01_en.tex",
      "lingua": "en"
    },
    {
      "titolo": "LAB 02 – Qiskit e Q#",
      "pdf": "Slide/Lab_02/Lab_02.pdf",
      "tex": "Sorgenti/Lab_02.tex",
      "lingua": "it"
    },
    {
      "titolo": "LAB 02 – Qiskit and Q# (EN)",
      "pdf": "Slide/Lab_02/Lab_02_en.pdf",
      "tex": "Sorgenti/Lab_02_en.tex",
      "lingua": "en"
    },
    {
      "titolo": "LAB 03 – C++ e diagnostica delle misure",
      "pdf": "Slide/Lab_03/Lab_03.pdf",
      "tex": "Sorgenti/Lab_03.tex",
      "lab": "03",
      "attivita": "Sei esercizi svolti",
      "notebook": "Slide/Lab_03/Lab_03_Esercizi.ipynb",
      "lingua": "it",
      "activity": "Six worked exercises",
      "starterEN": "Slide/Lab_03/Lab_03_Starter_en.ipynb",
      "notebookEN": "Slide/Lab_03/Lab_03_Esercizi_en.ipynb"
    },
    {
      "titolo": "LAB 03 – C++ and measurement diagnostics (EN)",
      "pdf": "Slide/Lab_03/Lab_03_en.pdf",
      "tex": "Sorgenti/Lab_03_en.tex",
      "lingua": "en"
    },
    {
      "titolo": "LAB 04 – Primitive algoritmiche in codice",
      "pdf": "Slide/Lab_04/Lab_04.pdf",
      "tex": "Sorgenti/Lab_04.tex",
      "lab": "04",
      "attivita": "Cinque attività NumPy",
      "notebook": "Slide/Lab_04/lab01_21_primitive_algoritmi_espliciti.ipynb",
      "lingua": "it",
      "activity": "Five NumPy activities",
      "starterEN": "Slide/Lab_04/Lab_04_Starter_en.ipynb",
      "notebookEN": "Slide/Lab_04/lab01_21_primitive_algoritmi_espliciti_en.ipynb"
    },
    {
      "titolo": "LAB 04 – Algorithmic primitives in code (EN)",
      "pdf": "Slide/Lab_04/Lab_04_en.pdf",
      "tex": "Sorgenti/Lab_04_en.tex",
      "lingua": "en"
    },
    {
      "titolo": "Qiskit – Circuiti e algoritmi",
      "pdf": "Slide/Guida_Qiskit/Guida_Qiskit.pdf",
      "tex": "Sorgenti/Guida_Qiskit.tex",
      "lingua": "it"
    },
    {
      "titolo": "Qiskit – Circuits and algorithms (EN)",
      "pdf": "Slide/Guida_Qiskit/Guida_Qiskit_en.pdf",
      "tex": "Sorgenti/Guida_Qiskit_en.tex",
      "lingua": "en",
      "programmi": "Slide/Guida_Qiskit/Guida_Qiskit_Esempi.zip",
      "titoloProgrammi": "Qiskit – 58 programmi Python",
      "siglaProgrammi": "PY",
      "programTitle": "Qiskit – 58 Python programs"
    },
    {
      "titolo": "Q# – Linguaggio e algoritmi",
      "pdf": "Slide/Guida_QSharp/Guida_QSharp.pdf",
      "tex": "Sorgenti/Guida_QSharp.tex",
      "lingua": "it"
    },
    {
      "titolo": "Q# – Language and algorithms (EN)",
      "pdf": "Slide/Guida_QSharp/Guida_QSharp_en.pdf",
      "tex": "Sorgenti/Guida_QSharp_en.tex",
      "lingua": "en",
      "programmi": "Slide/Guida_QSharp/Guida_QSharp_Esempi.zip",
      "titoloProgrammi": "Q# – 56 programmi e due errori intenzionali",
      "siglaProgrammi": "QS",
      "programTitle": "Q# – 56 programs and two deliberate errors"
    },
    {
      "titolo": "Avanzati 00 – Stati, porte e lettura delle misure",
      "pdf": "Slide/Avanzati_00/Avanzati_00.pdf",
      "tex": "Sorgenti/Avanzati_00.tex",
      "lingua": "it"
    },
    {
      "titolo": "Advanced 00 – States, gates, and measurement outcomes (EN)",
      "pdf": "Slide/Avanzati_00/Avanzati_00_en.pdf",
      "tex": "Sorgenti/Avanzati_00_en.tex",
      "lingua": "en",
      "programmi": "Slide/Avanzati_00/Avanzati_00_Notebook.zip",
      "titoloProgrammi": "Avanzati 00 – Notebook IT/EN",
      "siglaProgrammi": "A00",
      "programTitle": "Advanced 00 – Notebook IT/EN"
    },
    {
      "titolo": "Avanzati 01 – Grover su due e tre qubit",
      "pdf": "Slide/Avanzati_01/Avanzati_01.pdf",
      "tex": "Sorgenti/Avanzati_01.tex",
      "lingua": "it"
    },
    {
      "titolo": "Advanced 01 – Grover’s algorithm on two and three qubits (EN)",
      "pdf": "Slide/Avanzati_01/Avanzati_01_en.pdf",
      "tex": "Sorgenti/Avanzati_01_en.tex",
      "lingua": "en",
      "programmi": "Slide/Avanzati_01/Avanzati_01_Notebook.zip",
      "titoloProgrammi": "Avanzati 01 – Notebook IT/EN",
      "siglaProgrammi": "A01",
      "programTitle": "Advanced 01 – Notebook IT/EN"
    },
    {
      "titolo": "Avanzati 02 – Grover e il ripristino degli ausiliari",
      "pdf": "Slide/Avanzati_02/Avanzati_02.pdf",
      "tex": "Sorgenti/Avanzati_02.tex",
      "lingua": "it"
    },
    {
      "titolo": "Advanced 02 – Grover’s algorithm and uncomputation (EN)",
      "pdf": "Slide/Avanzati_02/Avanzati_02_en.pdf",
      "tex": "Sorgenti/Avanzati_02_en.tex",
      "lingua": "en",
      "programmi": "Slide/Avanzati_02/Avanzati_02_Notebook.zip",
      "titoloProgrammi": "Avanzati 02 – Notebook IT/EN",
      "siglaProgrammi": "A02",
      "programTitle": "Advanced 02 – Notebook IT/EN"
    },
    {
      "titolo": "Avanzati 03 – Fourier, periodicità e stima della fase",
      "pdf": "Slide/Avanzati_03/Avanzati_03.pdf",
      "tex": "Sorgenti/Avanzati_03.tex",
      "lingua": "it"
    },
    {
      "titolo": "Advanced 03 – Fourier, periodicity, and phase estimation (EN)",
      "pdf": "Slide/Avanzati_03/Avanzati_03_en.pdf",
      "tex": "Sorgenti/Avanzati_03_en.tex",
      "lingua": "en",
      "programmi": "Slide/Avanzati_03/Avanzati_03_Notebook.zip",
      "titoloProgrammi": "Avanzati 03 – Notebook IT/EN",
      "siglaProgrammi": "A03",
      "programTitle": "Advanced 03 – Notebook IT/EN"
    },
    {
      "titolo": "Avanzati 04 – L’algoritmo di Shor per il numero 15",
      "pdf": "Slide/Avanzati_04/Avanzati_04.pdf",
      "tex": "Sorgenti/Avanzati_04.tex",
      "lingua": "it"
    },
    {
      "titolo": "Advanced 04 – Shor’s algorithm for the number 15 (EN)",
      "pdf": "Slide/Avanzati_04/Avanzati_04_en.pdf",
      "tex": "Sorgenti/Avanzati_04_en.tex",
      "lingua": "en",
      "programmi": "Slide/Avanzati_04/Avanzati_04_Notebook.zip",
      "titoloProgrammi": "Avanzati 04 – Notebook IT/EN",
      "siglaProgrammi": "A04",
      "programTitle": "Advanced 04 – Notebook IT/EN"
    },
    {
      "titolo": "Avanzati 05 – BB84 e la scelta delle basi",
      "pdf": "Slide/Avanzati_05/Avanzati_05.pdf",
      "tex": "Sorgenti/Avanzati_05.tex",
      "lingua": "it"
    },
    {
      "titolo": "Advanced 05 – BB84 and the choice of bases (EN)",
      "pdf": "Slide/Avanzati_05/Avanzati_05_en.pdf",
      "tex": "Sorgenti/Avanzati_05_en.tex",
      "lingua": "en",
      "programmi": "Slide/Avanzati_05/Avanzati_05_Notebook.zip",
      "titoloProgrammi": "Avanzati 05 – Notebook IT/EN",
      "siglaProgrammi": "A05",
      "programTitle": "Advanced 05 – Notebook IT/EN"
    },
    {
      "titolo": "Avanzati 06 – QKD e gestione delle chiavi",
      "pdf": "Slide/Avanzati_06/Avanzati_06.pdf",
      "tex": "Sorgenti/Avanzati_06.tex",
      "lingua": "it"
    },
    {
      "titolo": "Advanced 06 – QKD and the key supply (EN)",
      "pdf": "Slide/Avanzati_06/Avanzati_06_en.pdf",
      "tex": "Sorgenti/Avanzati_06_en.tex",
      "lingua": "en",
      "programmi": "Slide/Avanzati_06/Avanzati_06_Notebook.zip",
      "titoloProgrammi": "Avanzati 06 – Notebook IT/EN",
      "siglaProgrammi": "A06",
      "programTitle": "Advanced 06 – Notebook IT/EN"
    },
    {
      "titolo": "Avanzati 07 – Codifica superdensa ed entropia condizionata",
      "pdf": "Slide/Avanzati_07/Avanzati_07.pdf",
      "tex": "Sorgenti/Avanzati_07.tex",
      "lingua": "it"
    },
    {
      "titolo": "Advanced 07 – Superdense coding and conditional entropy (EN)",
      "pdf": "Slide/Avanzati_07/Avanzati_07_en.pdf",
      "tex": "Sorgenti/Avanzati_07_en.tex",
      "lingua": "en",
      "programmi": "Slide/Avanzati_07/Avanzati_07_Notebook.zip",
      "titoloProgrammi": "Avanzati 07 – Notebook IT/EN",
      "siglaProgrammi": "A07",
      "programTitle": "Advanced 07 – Notebook IT/EN"
    },
    {
      "titolo": "Avanzati 08 – Il codice a tre qubit contro le inversioni",
      "pdf": "Slide/Avanzati_08/Avanzati_08.pdf",
      "tex": "Sorgenti/Avanzati_08.tex",
      "lingua": "it"
    },
    {
      "titolo": "Advanced 08 – The three-qubit code for bit flips (EN)",
      "pdf": "Slide/Avanzati_08/Avanzati_08_en.pdf",
      "tex": "Sorgenti/Avanzati_08_en.tex",
      "lingua": "en",
      "programmi": "Slide/Avanzati_08/Avanzati_08_Notebook.zip",
      "titoloProgrammi": "Avanzati 08 – Notebook IT/EN",
      "siglaProgrammi": "A08",
      "programTitle": "Advanced 08 – Notebook IT/EN"
    },
    {
      "titolo": "Avanzati 09 – Il codice a cinque qubit e le sedici sindromi",
      "pdf": "Slide/Avanzati_09/Avanzati_09.pdf",
      "tex": "Sorgenti/Avanzati_09.tex",
      "lingua": "it"
    },
    {
      "titolo": "Advanced 09 – The five-qubit code and its sixteen syndromes (EN)",
      "pdf": "Slide/Avanzati_09/Avanzati_09_en.pdf",
      "tex": "Sorgenti/Avanzati_09_en.tex",
      "lingua": "en",
      "programmi": "Slide/Avanzati_09/Avanzati_09_Notebook.zip",
      "titoloProgrammi": "Avanzati 09 – Notebook IT/EN",
      "siglaProgrammi": "A09",
      "programTitle": "Advanced 09 – Notebook IT/EN"
    },
    {
      "titolo": "Avanzati 10 – Il codice di Steane a sette qubit",
      "pdf": "Slide/Avanzati_10/Avanzati_10.pdf",
      "tex": "Sorgenti/Avanzati_10.tex",
      "lingua": "it"
    },
    {
      "titolo": "Advanced 10 – The Steane code on seven qubits (EN)",
      "pdf": "Slide/Avanzati_10/Avanzati_10_en.pdf",
      "tex": "Sorgenti/Avanzati_10_en.tex",
      "lingua": "en",
      "programmi": "Slide/Avanzati_10/Avanzati_10_Notebook.zip",
      "titoloProgrammi": "Avanzati 10 – Notebook IT/EN",
      "siglaProgrammi": "A10",
      "programTitle": "Advanced 10 – Notebook IT/EN"
    },
    {
      "titolo": "Avanzati 11 – Il codice di Shor a nove qubit",
      "pdf": "Slide/Avanzati_11/Avanzati_11.pdf",
      "tex": "Sorgenti/Avanzati_11.tex",
      "lingua": "it"
    },
    {
      "titolo": "Advanced 11 – Shor’s code on nine qubits (EN)",
      "pdf": "Slide/Avanzati_11/Avanzati_11_en.pdf",
      "tex": "Sorgenti/Avanzati_11_en.tex",
      "lingua": "en",
      "programmi": "Slide/Avanzati_11/Avanzati_11_Notebook.zip",
      "titoloProgrammi": "Avanzati 11 – Notebook IT/EN",
      "siglaProgrammi": "A11",
      "programTitle": "Advanced 11 – Notebook IT/EN"
    },
    {
      "titolo": "QK15 – 15 problemi",
      "pdf": "Slide/QK15/QK15_Problemi.pdf",
      "tex": "Sorgenti/QK15_Problemi.tex",
      "lingua": "it",
      "raccolta": "Problemi",
      "programmi": "Slide/QK15/QK15_Problemi_Notebook.zip",
      "titoloProgrammi": "QK15 – 15 notebook da completare",
      "siglaProgrammi": "QK",
      "programTitle": "QK15 – 15 starter notebooks",
      "programmiEN": "Slide/QK15/QK15_Problemi_Notebook_en.zip"
    },
    {
      "titolo": "QK15 – 15 problems (EN)",
      "pdf": "Slide/QK15/QK15_Problemi_en.pdf",
      "tex": "Sorgenti/QK15_Problemi_en.tex",
      "lingua": "en",
      "raccolta": "Problemi"
    },
    {
      "titolo": "QK15 – Soluzionario",
      "pdf": "Slide/QK15/QK15_Soluzioni.pdf",
      "tex": "Sorgenti/QK15_Soluzioni.tex",
      "lingua": "it",
      "raccolta": "Soluzioni",
      "programmi": "Slide/QK15/QK15_Soluzioni_Notebook.zip",
      "titoloProgrammi": "QK15 – 15 notebook commentati",
      "siglaProgrammi": "Sol.",
      "programTitle": "QK15 – 15 annotated notebooks",
      "programmiEN": "Slide/QK15/QK15_Soluzioni_Notebook_en.zip"
    },
    {
      "titolo": "QK15 – Worked solutions (EN)",
      "pdf": "Slide/QK15/QK15_Soluzioni_en.pdf",
      "tex": "Sorgenti/QK15_Soluzioni_en.tex",
      "lingua": "en",
      "raccolta": "Soluzioni"
    },
    {
      "titolo": "Problemi",
      "pdf": "Laboratorio/QK/QK15_Problemi_e_Soluzioni_COMPLETO/QK15_Pacchetto_Problemi_e_Soluzioni/Problemi/PDF/Raccolta_completa.pdf",
      "formato": "A4",
      "en": "Problem set",
      "pdfEN": "Slide/QK15/A4/QK15_Problems_en.pdf"
    },
    {
      "titolo": "Soluzionario",
      "pdf": "Laboratorio/QK/QK15_Problemi_e_Soluzioni_COMPLETO/QK15_Pacchetto_Problemi_e_Soluzioni/Soluzioni/PDF/Soluzionario_completo.pdf",
      "formato": "A4",
      "en": "Worked solutions",
      "pdfEN": "Slide/QK15/A4/QK15_Solutions_en.pdf"
    },
    {
      "titolo": "Domande e risposte",
      "pdf": "Laboratorio/QK/QK15_Problemi_e_Soluzioni_COMPLETO/QK15_Pacchetto_Problemi_e_Soluzioni/Soluzioni/PDF/Appendice_domande.pdf",
      "formato": "A4",
      "en": "Questions and answers",
      "pdfEN": "Slide/QK15/A4/QK15_Discussion_en.pdf"
    }
  ]
};
