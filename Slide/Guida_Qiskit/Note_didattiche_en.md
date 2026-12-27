# Qiskit. Circuits and algorithms

The 152 entries follow the original page numbers. The contents and sources are on pages 153 and 154 of the guide. Program names, comments, and terminal output match the distributed files.

## 001. Qiskit. Circuits and algorithms

A self-contained course on quantum programming. Run the accompanying examples locally with Python, Qiskit, and Qiskit Aer. The cover illustrations are conceptual.

## 002. Quantum computation inside a program

A “quantum program” often includes a hybrid workflow. Distinguish the host program from the description of the quantum computation. Algorithms can have different architectures and can run without a remote device. In a local simulation, a classical computer also simulates the circuit. Explain the software roles without implying a universal speedup from a quantum processor.

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/guides/tools-intro>
- <https://learn.microsoft.com/en-us/azure/quantum/overview-azure-quantum>

## 003. Using Qiskit in Python

Distinguish the Python language from the Qiskit SDK. A Python loop can append instructions repeatedly without creating a loop on the device. We study static circuits before the additional control mechanisms in dynamic circuits. The Python interface is one aspect of the SDK. The 2.0 series also introduced an initial C API, and the internals increasingly use Rust.

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/guides/construct-circuits>
- <https://www.ibm.com/quantum/blog/qiskit-2-0-release-summary>

## 004. Qiskit’s first release in 2017

The year 2017 marks the first SDK distribution. Quantum software research began earlier and version 1.0 arrived later. Python enables integration with scientific computing. Individual contributors may have had different motivations. Terra, Aqua, and Ignis are historical ecosystem names and do not describe the current installation layout.

**Sources**

- <https://www.ibm.com/quantum/blog/quantum-software-vision>
- <https://www.ibm.com/quantum/blog/qiskit-1-launch>

## 005. The software version is part of the example

Qiskit SDK 1.0 became available on February 15, 2024. IBM published its account on March 6. The 2.0 series began in March 2025. Major versions may introduce breaking changes under a stability policy. Record versions for qiskit and separate packages. Keep the tested environment during the exercises and avoid automatic upgrades.

**Sources**

- <https://www.ibm.com/quantum/blog/qiskit-1-0-release-summary>
- <https://www.ibm.com/quantum/blog/qiskit-2-0-release-summary>

## 006. The SDK, simulator, and remote service

Aer is a separate package, qiskit-aer. The core also supports local calculations through tools such as quantum_info. In July 2026 IBM announced the gradual change of name from Qiskit Runtime Service to IBM Quantum Compute Service. The APIs and the qiskit-ibm-runtime client package name stay the same. Local lessons require no credentials, subscriptions, or hardware access.

**Sources**

- <https://qiskit.github.io/qiskit-aer/>
- <https://www.ibm.com/quantum/blog/qiskit-2-5-release-summary>
- <https://quantum.cloud.ibm.com/docs/api/qiskit-ibm-runtime/runtime-service>

## 007. From circuit to experimental data

Transpilation can decompose gates, choose a mapping, and respect device connectivity. A simulator can have different constraints, and local calculations may follow different paths. Here we introduce sampling. Other interfaces return expectation values or expose a simulated state. A count histogram is one possible result. Successful compilation alone proves no quantum advantage.

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/guides/transpile>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.quantum_info.Statevector>

## 008. Circuits and data analysis in Python

Python keeps circuit construction and result analysis together. Evaluate compiler performance, algorithmic complexity, and any advantage over a classical solution separately. Comparing circuits before and after a transformation requires semantic equivalence and a defined target.

**Sources**

- <https://www.ibm.com/quantum/blog/quantum-software-vision>
- <https://www.ibm.com/quantum/blog/qiskit-2-0-release-summary>

## 009. Q# as a language for quantum algorithms

Q# is the language and the QDK is the toolkit. The companion course uses pure Q# in VS Code without requiring Python. Adjoint and Controlled apply to compatible operations. Procedures with measurements or classical effects may lack these properties. Integration does not imply line-by-line interchangeability or universal device support. Avoid tying Qiskit exclusively to IBM or Q# exclusively to Microsoft.

**Sources**

- <https://learn.microsoft.com/en-us/azure/quantum/qsharp-overview>
- <https://learn.microsoft.com/en-us/azure/quantum/qdk-language-support-overview>

## 010. Measurements and the simulated state

Repeat the initial preparation and the entire experiment. Repeatedly measuring a collapsed qubit fails to produce independent samples from the original distribution. Only some simulators and interfaces provide access to amplitudes. Full-state simulation requires resources that grow exponentially with qubit count. Specialized methods exist for particular circuit families. To establish an algorithmic advantage, specify the problem, cost model, and classical comparison.

**Sources**

- <https://qiskit.github.io/qiskit-aer/>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.quantum_info.Statevector>

## 011. Prerequisites and sequence of examples

Review algebra as needed and distinguish deterministic results from fluctuating frequencies. The labs provide standalone source files, terminal runs, and output interpretations. Ask for predictions before revealing results. For oracles, discuss the promise, query cost, and what the example demonstrates. Local work requires no cloud account.

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/guides/tools-intro>
- <https://qiskit.github.io/qiskit-aer/>

## 012. The circuit as an object

Section opener. The TikZ illustration is conceptual and does not specify an executable circuit.

## 013. A first complete experiment

QuantumCircuit(1, 1) describes a qubit and a classical bit. The x and measure methods append instructions. transpile adapts the circuit to the backend and run starts the simulation. result waits for completion and get_counts collects outcomes. Our local experiments initialize qubits to zero.

The key 1 identifies the measured bit. The value 8 counts how many runs produced it. Preparation is deterministic in the ideal model, so no other outcomes appear.

Program `esempi/E01_primo_circuito.py`

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/guides/construct-circuits>
- <https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.AerSimulator.html>

## 014. Eight runs of the same circuit

QuantumCircuit(1, 1) describes a qubit and a classical bit. The x and measure methods append instructions. transpile adapts the circuit to the backend and run starts the simulation. result waits for completion and get_counts collects outcomes. Our local experiments initialize qubits to zero.

The key 1 identifies the measured bit. The value 8 counts how many runs produced it. Preparation is deterministic in the ideal model, so no other outcomes appear.

Program `esempi/E01_primo_circuito.py`

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/guides/construct-circuits>
- <https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.AerSimulator.html>

## 015. A function on classical bits

The ^= operator updates the accumulator by XOR, which adds bits modulo two. The def keyword defines parita, a classical calculation here. A Python function can also build a circuit. Its body determines its behavior.

Three entries equal one, so the parity is odd. The accumulator toggles at each one and stays unchanged at each zero.

Program `esempi/E02_parita_classica.py`

**Sources**

- <https://docs.python.org/3/reference/expressions.html#binary-bitwise-operations>
- <https://docs.python.org/3/reference/compound_stmts.html#function-definitions>

## 016. The parity of a list

The ^= operator updates the accumulator by XOR, which adds bits modulo two. The def keyword defines parita, a classical calculation here. A Python function can also build a circuit. Its body determines its behavior.

Three entries equal one, so the parity is odd. The accumulator toggles at each one and stays unchanged at each zero.

Program `esempi/E02_parita_classica.py`

**Sources**

- <https://docs.python.org/3/reference/expressions.html#binary-bitwise-operations>
- <https://docs.python.org/3/reference/compound_stmts.html#function-definitions>

## 017. The instructions in a circuit

A circuit is a Python data structure. Its Qubit objects identify logical wires without exposing amplitudes. Appending measure specifies where the outcome will go during execution. The construction call returns no physical outcome.

The output lists h and measure and the numbers of qubits and classical bits. We have yet to call a backend, so there is no measured bit.

Program `esempi/E03_istruzioni.py`

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/guides/construct-circuits>
- <https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.AerSimulator.html>

## 018. A description awaiting execution

A circuit is a Python data structure. Its Qubit objects identify logical wires without exposing amplitudes. Appending measure specifies where the outcome will go during execution. The construction call returns no physical outcome.

The output lists h and measure and the numbers of qubits and classical bits. We have yet to call a backend, so there is no measured bit.

Program `esempi/E03_istruzioni.py`

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/guides/construct-circuits>
- <https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.AerSimulator.html>

## 019. A loop during circuit construction

We count gates in qc before compilation. Distinguish iteration in the host program from the resulting circuit instructions. Starting from zero, the parity of the number of X gates determines the output.

All three gates appear in the original circuit. Two flips cancel and the third prepares one. The compiler may simplify the sequence while preserving its behavior.

Program `esempi/E04_ciclo_costruzione.py`

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/guides/construct-circuits>
- <https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.AerSimulator.html>

## 020. Three consecutive flips

We count gates in qc before compilation. Distinguish iteration in the host program from the resulting circuit instructions. Starting from zero, the parity of the number of X gates determines the output.

All three gates appear in the original circuit. Two flips cancel and the third prepares one. The compiler may simplify the sequence while preserving its behavior.

Program `esempi/E04_ciclo_costruzione.py`

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/guides/construct-circuits>
- <https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.AerSimulator.html>

## 021. A choice made before execution

A Python if can depend on data already available to the host. Classical control during quantum execution needs a circuit construct introduced later. The Boolean here is a classical variable.

When prepara_uno is True, Python inserts X and measurement always yields one. With False, only the measurement would remain and it would always yield zero.

Program `esempi/E05_scelta_python.py`

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/guides/construct-circuits>
- <https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.AerSimulator.html>

## 022. The branch Python selects

A Python if can depend on data already available to the host. Classical control during quantum execution needs a circuit construct introduced later. The Boolean here is a classical variable.

When prepara_uno is True, Python inserts X and measurement always yields one. With False, only the measurement would remain and it would always yield zero.

Program `esempi/E05_scelta_python.py`

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/guides/construct-circuits>
- <https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.AerSimulator.html>

## 023. Preparing a qubit from a classical bit

Each call creates a new object. By convention, a builder returns a QuantumCircuit and an analysis function returns classical data. Normally assert checks that bit belongs to {0, 1}. Python omits the assertion under -O.

For both allowed inputs, the measured bit matches the value passed to prepara. Each set of eight runs uses a circuit built for that input.

Program `esempi/E06_funzione_costruttrice.py`

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/guides/construct-circuits>
- <https://docs.python.org/3/reference/simple_stmts.html#the-assert-statement>

## 024. One contract for two inputs

Each call creates a new object. By convention, a builder returns a QuantumCircuit and an analysis function returns classical data. Normally assert checks that bit belongs to {0, 1}. Python omits the assertion under -O.

For both allowed inputs, the measured bit matches the value passed to prepara. Each set of eight runs uses a circuit built for that input.

Program `esempi/E06_funzione_costruttrice.py`

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/guides/construct-circuits>
- <https://docs.python.org/3/reference/simple_stmts.html#the-assert-statement>

## 025. Measurements and results

Section opener. The TikZ illustration is conceptual and does not specify an executable circuit.

## 026. One state, many runs

The ideal experiment specifies probabilities. Sampling yields integer counts. A seed controls the simulator’s pseudorandom generator for reproducibility in the tested environment. It has no bearing on future hardware runs. More shots reduce statistical uncertainty but cannot automatically correct systematic errors.

**Sources**

- <https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.AerSimulator.html>
- <https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering>

## 027. Measuring the initial state

We measure in the computational basis, also called the Z basis. The call measure(0, 0) connects q0 to c0. The instruction is present before compilation. The result appears only after simulation.

All 64 runs return zero. The number of repetitions changes the count while the outcome probability remains one in this ideal model.

Program `esempi/E07_misura_zero.py`

**Sources**

- <https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.AerSimulator.html>
- <https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering>

## 028. A deterministic outcome

We measure in the computational basis, also called the Z basis. The call measure(0, 0) connects q0 to c0. The instruction is present before compilation. The result appears only after simulation.

All 64 runs return zero. The number of repetitions changes the count while the outcome probability remains one in this ideal model.

Program `esempi/E07_misura_zero.py`

**Sources**

- <https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.AerSimulator.html>
- <https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering>

## 029. The X gate before measurement

X is unitary and reversible. It swaps the two computational basis states. On a general state it swaps the amplitudes. The Boolean negation analogy applies only to basis inputs and cannot fully describe a qubit.

The key 1 accounts for every run. Measurement perfectly distinguishes zero and one in the ideal simulator. Preparation or readout errors would require a different model.

Program `esempi/E08_misura_uno.py`

**Sources**

- <https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.AerSimulator.html>
- <https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering>

## 030. Measuring the one state

X is unitary and reversible. It swaps the two computational basis states. On a general state it swaps the amplitudes. The Boolean negation analogy applies only to basis inputs and cannot fully describe a qubit.

The key 1 accounts for every run. Measurement perfectly distinguishes zero and one in the ideal simulator. Preparation or readout errors would require a different model.

Program `esempi/E08_misura_uno.py`

**Sources**

- <https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.AerSimulator.html>
- <https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering>

## 031. Probabilities and frequencies after Hadamard

Each shot begins with the specified initial preparation. Measuring a single qubit 64 times without preparing it again would be a different experiment. The program checks only the total and the allowed outcomes, leaving counts free to differ.

Counts can differ even when theoretical probabilities agree. Frequency is an estimate from the sample. The seed makes this simulation reproducible in the specified environment.

Program `esempi/E09_hadamard_conteggi.py`

**Sources**

- <https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.AerSimulator.html>
- <https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering>

## 032. A sample of 64 runs

Each shot begins with the specified initial preparation. Measuring a single qubit 64 times without preparing it again would be a different experiment. The program checks only the total and the allowed outcomes, leaving counts free to differ.

Counts can differ even when theoretical probabilities agree. Frequency is an estimate from the sample. The seed makes this simulation reproducible in the specified environment.

Program `esempi/E09_hadamard_conteggi.py`

**Sources**

- <https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.AerSimulator.html>
- <https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering>

## 033. Two measurements with no intervening gates

The first measurement projects the state in the Z basis. In the ideal model, measuring again immediately in the same basis repeats the outcome. Storing both results takes two classical bits and one qubit. Equal outcomes hide the reversed display order, which we will study with asymmetric results.

Only 00 and 11 appear because the measurements agree. Strings show c1 on the left and c0 on the right, so we read the second measurement first.

Program `esempi/E10_due_misure.py`

**Sources**

- <https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.AerSimulator.html>
- <https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering>

## 034. The second measurement confirms the first

The first measurement projects the state in the Z basis. In the ideal model, measuring again immediately in the same basis repeats the outcome. Storing both results takes two classical bits and one qubit. Equal outcomes hide the reversed display order, which we will study with asymmetric results.

Only 00 and 11 appear because the measurements agree. Strings show c1 on the left and c0 on the right, so we read the second measurement first.

Program `esempi/E10_due_misure.py`

**Sources**

- <https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.AerSimulator.html>
- <https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering>

## 035. Reset between measurements

Reset prepares zero and generally has no unitary inverse. X swaps zero and one while preserving information. This comparison shows why reset cannot serve as a gate that undoes any preceding transformation.

The left bit always reads zero because we measure it after reset. The right bit retains the earlier random outcome. Reset leaves this classical record intact.

Program `esempi/E11_reset_dopo_misura.py`

**Sources**

- <https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.AerSimulator.html>
- <https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering>

## 036. A new preparation in the same circuit

Reset prepares zero and generally has no unitary inverse. X swaps zero and one while preserving information. This comparison shows why reset cannot serve as a gate that undoes any preceding transformation.

The left bit always reads zero because we measure it after reset. The right bit retains the earlier random outcome. Reset leaves this classical record intact.

Program `esempi/E11_reset_dopo_misura.py`

**Sources**

- <https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.AerSimulator.html>
- <https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering>

## 037. An angle sets the probability

Qiskit expresses angles in radians. Acting on zero, Ry(theta) produces $\cos(\theta/2)\lvert 0\rangle+\sin(\theta/2)\lvert 1\rangle$. The probability of one is the squared sine of the half angle. The program displays the classical prediction alongside the observed count as separate quantities.

Angles zero and pi give deterministic outcomes. At pi/2 the probability of one is one half and the count fluctuates. The angle sets the preparation and the seed controls sampling.

Program `esempi/E12_rotazioni_ry.py`

**Sources**

- <https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.AerSimulator.html>
- <https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering>

## 038. Three preparations with Ry

Qiskit expresses angles in radians. Acting on zero, Ry(theta) produces $\cos(\theta/2)\lvert 0\rangle+\sin(\theta/2)\lvert 1\rangle$. The probability of one is the squared sine of the half angle. The program displays the classical prediction alongside the observed count as separate quantities.

Angles zero and pi give deterministic outcomes. At pi/2 the probability of one is one half and the count fluctuates. The angle sets the preparation and the seed controls sampling.

Program `esempi/E12_rotazioni_ry.py`

**Sources**

- <https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.AerSimulator.html>
- <https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering>

## 039. Interference and measurement bases

Section opener. The TikZ illustration is conceptual and does not specify an executable circuit.

## 040. Amplitudes with different signs

Amplitudes can be complex, although real numbers with different signs suffice here. Probabilities are squared magnitudes. Relative phase between components can affect interference. A common global phase leaves measurement statistics unchanged. The next experiments illustrate this distinction with a single qubit.

**Sources**

- <https://quantum.cloud.ibm.com/learning/courses/basics-of-quantum-information/single-systems/quantum-information>

## 041. Two successive Hadamard gates

Hadamard squared is the identity. Treating the first step as an already resolved coin toss would give a classical mixture unable to reproduce this behavior. We measure only after both gates.

Every run returns zero again. The qubit was in superposition between the gates. The second gate caused the amplitudes to interfere.

Program `esempi/E13_due_hadamard.py`

**Sources**

- <https://quantum.cloud.ibm.com/learning/courses/basics-of-quantum-information/single-systems/quantum-information>

## 042. Interference restores the initial state

Hadamard squared is the identity. Treating the first step as an already resolved coin toss would give a classical mixture unable to reproduce this behavior. We measure only after both gates.

Every run returns zero again. The qubit was in superposition between the gates. The second gate caused the amplitudes to interfere.

Program `esempi/E13_due_hadamard.py`

**Sources**

- <https://quantum.cloud.ibm.com/learning/courses/basics-of-quantum-information/single-systems/quantum-information>

## 043. Relative phase changes the output

The first H prepares plus. Z changes it to minus, with the same computational basis probabilities and a different relative sign. The last H maps minus to one. A global phase common to all amplitudes would have no such effect.

The final measurement always returns one. The second Hadamard turns a relative phase change, invisible to an immediate Z measurement, into a change in interference.

Program `esempi/E14_fase_relativa.py`

**Sources**

- <https://quantum.cloud.ibm.com/learning/courses/basics-of-quantum-information/single-systems/quantum-information>

## 044. The H-Z-H sequence prepares one

The first H prepares plus. Z changes it to minus, with the same computational basis probabilities and a different relative sign. The last H maps minus to one. A global phase common to all amplitudes would have no such effect.

The final measurement always returns one. The second Hadamard turns a relative phase change, invisible to an immediate Z measurement, into a change in interference.

Program `esempi/E14_fase_relativa.py`

**Sources**

- <https://quantum.cloud.ibm.com/learning/courses/basics-of-quantum-information/single-systems/quantum-information>

## 045. The order of X and H

The code lists gates in time order. In matrix notation the product acts on a ket from right to left, so X followed by H corresponds to HX. The measurement basis makes the difference between the two states observable.

The readout distinguishes the preparations unambiguously. X followed by H prepares minus. H followed by X prepares plus. The final gate is part of the X basis measurement.

Program `esempi/E15_ordine_x_h.py`

**Sources**

- <https://quantum.cloud.ibm.com/learning/courses/basics-of-quantum-information/single-systems/quantum-information>

## 046. Distinguishing two sequences in the X basis

The code lists gates in time order. In matrix notation the product acts on a ket from right to left, so X followed by H corresponds to HX. The measurement basis makes the difference between the two states observable.

The readout distinguishes the preparations unambiguously. X followed by H prepares minus. H followed by X prepares plus. The final gate is part of the X basis measurement.

Program `esempi/E15_ordine_x_h.py`

**Sources**

- <https://quantum.cloud.ibm.com/learning/courses/basics-of-quantum-information/single-systems/quantum-information>

## 047. Measuring the plus and minus states

Here an X measurement amounts to applying H and then measuring Z. The first H prepares plus, the optional Z prepares minus, and the last H changes the readout basis. Bit zero corresponds to eigenvalue +1 and bit one to -1.

Zero identifies plus and one identifies minus. These are classical labels for the two X measurement outcomes. The classical register stores the result as a bit.

Program `esempi/E16_base_x.py`

**Sources**

- <https://quantum.cloud.ibm.com/learning/courses/basics-of-quantum-information/single-systems/quantum-information>

## 048. The X basis separates plus and minus

Here an X measurement amounts to applying H and then measuring Z. The first H prepares plus, the optional Z prepares minus, and the last H changes the readout basis. Bit zero corresponds to eigenvalue +1 and bit one to -1.

Zero identifies plus and one identifies minus. These are classical labels for the two X measurement outcomes. The classical register stores the result as a bit.

Program `esempi/E16_base_x.py`

**Sources**

- <https://quantum.cloud.ibm.com/learning/courses/basics-of-quantum-information/single-systems/quantum-information>

## 049. A measurement between Hadamard gates

If we ignore the intermediate outcome, the qubit is now an equal mixture of the Z basis states. The full circuit also records the outcome so we can observe the four possible pairs. Aer supports this intermediate measurement. A sampler restricted to final measurements would be unsuitable.

The first measurement projects the qubit onto zero or one. The second H then gives both final outcomes equal probabilities. The overall sequence no longer implements H squared.

Program `esempi/E17_misura_intermedia.py`

**Sources**

- <https://quantum.cloud.ibm.com/learning/courses/basics-of-quantum-information/single-systems/quantum-information>

## 050. The intermediate measurement changes the statistics

If we ignore the intermediate outcome, the qubit is now an equal mixture of the Z basis states. The full circuit also records the outcome so we can observe the four possible pairs. Aer supports this intermediate measurement. A sampler restricted to final measurements would be unsuitable.

The first measurement projects the qubit onto zero or one. The second H then gives both final outcomes equal probabilities. The overall sequence no longer implements H squared.

Program `esempi/E17_misura_intermedia.py`

**Sources**

- <https://quantum.cloud.ibm.com/learning/courses/basics-of-quantum-information/single-systems/quantum-information>

## 051. Registers and correlations

Section opener. The TikZ illustration is conceptual and does not specify an executable circuit.

## 052. Qubits, classical bits, and string positions

These conventions describe different objects. A circuit diagram usually places q0 at the top. In our Aer workflow, count strings place c0 on the right. With permuted measurements a string position alone cannot identify a qubit. Multiple classical registers also require an explicit grouping convention.

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/quantum_info>

## 053. Qubit indices and result strings

With one classical register and measurements from qi to ci, get_counts uses c2c1c0. The list [1, 1, 0] gives values in increasing index order. Keep this distinction in mind when recovering a hidden string.

All 64 runs return 011. The first character is c2, which equals zero. The character order affects how we read the data while leaving the prepared state unchanged.

Program `esempi/E18_ordine_bit.py`

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/quantum_info>

## 054. The string 011 represents c2c1c0

With one classical register and measurements from qi to ci, get_counts uses c2c1c0. The list [1, 1, 0] gives values in increasing index order. Keep this distinction in mind when recovering a hidden string.

All 64 runs return 011. The first character is c2, which equals zero. The character order affects how we read the data while leaving the prepared state unchanged.

Program `esempi/E18_ordine_bit.py`

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/quantum_info>

## 055. Where the measurement is stored

The measure method takes corresponding sequences of qubits and classical bits. Exchanging destinations changes where a result is written. The drawing stays in the same order and no SWAP gate is required. Blindly reversing strings with a slice would hide this distinction.

Both 01 and 10 are correct. In the first circuit c0 receives one. In the second c1 receives it. Read the string with the mapping specified by measure.

Program `esempi/E19_mappa_misure.py`

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/quantum_info>

## 056. One preparation, two assignments

The measure method takes corresponding sequences of qubits and classical bits. Exchanging destinations changes where a result is written. The drawing stays in the same order and no SWAP gate is required. Blindly reversing strings with a slice would hide this distinction.

Both 01 and 10 are correct. In the first circuit c0 receives one. In the second c1 receives it. Read the string with the mapping specified by measure.

Program `esempi/E19_mappa_misure.py`

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/quantum_info>

## 057. Control and target of CNOT

The table uses q1q0, consistent with computational basis integers. Quantum control and a Python condition operate at different levels. The linear extension of the table describes how the same CNOT acts on superpositions.

Inputs 01 and 11 exchange places. Both have q0 equal to one, so q1 flips. The other inputs stay fixed. The control retains its value in every case.

Program `esempi/E20_tabella_cnot.py`

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/quantum_info>

## 058. The complete table for four inputs

The table uses q1q0, consistent with computational basis integers. Quantum control and a Python condition operate at different levels. The linear extension of the table describes how the same CNOT acts on superpositions.

Inputs 01 and 11 exchange places. Both have q0 equal to one, so q1 flips. The other inputs stay fixed. The control retains its value in every case.

Program `esempi/E20_tabella_cnot.py`

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/quantum_info>

## 059. Bell state correlations

Phi+ is the normalized sum of 00 and 11. Each qubit alone has two equally likely outcomes. Their agreement is certain, yet neither party can choose a local outcome to transmit information to the other.

Only 00 and 11 occur. Their frequencies may differ, yet the bits agree in every run. This measurement alone cannot distinguish the Bell state from a classical mixture.

Program `esempi/E21_bell_z.py`

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/quantum_info>

## 060. Random outcomes that agree

Phi+ is the normalized sum of 00 and 11. Each qubit alone has two equally likely outcomes. Their agreement is certain, yet neither party can choose a local outcome to transmit information to the other.

Only 00 and 11 occur. Their frequencies may differ, yet the bits agree in every run. This measurement alone cannot distinguish the Bell state from a classical mixture.

Program `esempi/E21_bell_z.py`

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/quantum_info>

## 061. The same pair in the X basis

An X readout applies H before measuring Z. Phi+ is also the normalized sum of ++ and --. Agreement in two bases will distinguish the coherent pair from an equal mixture of 00 and 11.

The X basis also yields only matching outcomes, either two plus signs or two minus signs. Bits 0 and 1 encode these outcomes in the chosen basis.

Program `esempi/E22_bell_x.py`

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/quantum_info>

## 062. Correlations survive the basis change

An X readout applies H before measuring Z. Phi+ is also the normalized sum of ++ and --. Agreement in two bases will distinguish the coherent pair from an equal mixture of 00 and 11.

The X basis also yields only matching outcomes, either two plus signs or two minus signs. Bits 0 and 1 encode these outcomes in the chosen basis.

Program `esempi/E22_bell_x.py`

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/quantum_info>

## 063. Bell state and classical mixture

A density matrix represents both pure states and mixtures. For the Bell state it has off-diagonal terms connecting 00 and 11. The mixture lacks them. A basis change exposes the difference in measurement probabilities. The comparison does not constitute a Bell test.

In Z the probabilities agree. In X the mixture also allows 01 and 10 with probability 1/4 each, while the Bell state preserves agreement. The printed probabilities come directly from the model without sampling.

Program `esempi/E23_bell_e_miscela.py`

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/quantum_info>

## 064. The X basis reveals the difference

A density matrix represents both pure states and mixtures. For the Bell state it has off-diagonal terms connecting 00 and 11. The mixture lacks them. A basis change exposes the difference in measurement probabilities. The comparison does not constitute a Bell test.

In Z the probabilities agree. In X the mixture also allows 01 and 10 with probability 1/4 each, while the Bell state preserves agreement. The printed probabilities come directly from the model without sampling.

Program `esempi/E23_bell_e_miscela.py`

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/quantum_info>

## 065. Composing circuits

Section opener. The TikZ illustration is conceptual and does not specify an executable circuit.

## 066. Object identity and function contracts

Python assignment preserves a reference to the object. A QuantumCircuit copy makes subsequent structural changes independent. Read each method’s contract for its inplace options. Methods that modify the object often return None. These programming rules operate separately from qubit evolution.

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.QuantumCircuit>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.Parameter>

## 067. Two names for the same circuit

For C++ users the analogy is between aliases and separate objects. Assignment semantics depend on the language. In Python, is tests whether names refer to the same object. The count_ops() method counts instructions by type. It reveals edits to a and copia without testing identity. Neither check requires execution.

The X added through b also appears in a. The H added to the copy stays there. The copy duplicates the classical description of a circuit, leaving the quantum state untouched.

Program `esempi/E24_alias_e_copia.py`

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.QuantumCircuit>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.Parameter>

## 068. Assignment preserves object identity

For C++ users the analogy is between aliases and separate objects. Assignment semantics depend on the language. In Python, is tests whether names refer to the same object. The count_ops() method counts instructions by type. It reveals edits to a and copia without testing identity. Neither check requires execution.

The X added through b also appears in a. The H added to the copy stays there. The copy duplicates the classical description of a circuit, leaving the quantum state untouched.

Program `esempi/E24_alias_e_copia.py`

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.QuantumCircuit>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.Parameter>

## 069. Preparing a register from a list

The contract distinguishes classical input from the returned circuit description. The function has no access to a running quantum state. Each call creates an independent object and avoids side effects on the caller’s earlier circuits.

The list [0, 1, 1] yields 110 in c2c1c0 order. The caller adds measurements and starts the simulator after receiving the circuit from prepara.

Program `esempi/E25_funzione_costruttrice.py`

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.QuantumCircuit>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.Parameter>

## 070. prepara returns a circuit without measurements

The contract distinguishes classical input from the returned circuit description. The function has no access to a running quantum state. Each call creates an independent object and avoids side effects on the caller’s earlier circuits.

The list [0, 1, 1] yields 110 in c2c1c0 order. The caller adds measurements and starts the simulator after receiving the circuit from prepara.

Program `esempi/E25_funzione_costruttrice.py`

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.QuantumCircuit>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.Parameter>

## 071. Composition and in-place updates

Instructions follow diagram time from left to right. In a product acting on kets, the later transformation multiplies on the left. Confusing the return value of compose with the modified object often leads to binding the circuit name to None.

The first composition leaves one instruction in base and produces two in composto. The second modifies base and returns None. Adding H to H, Z always yields 1.

Program `esempi/E26_compose.py`

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.QuantumCircuit>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.Parameter>

## 072. How compose changes the base circuit

Instructions follow diagram time from left to right. In a product acting on kets, the later transformation multiplies on the left. Confusing the return value of compose with the modified object often leads to binding the circuit name to None.

The first composition leaves one instruction in base and produces two in composto. The second modifies base and returns None. Adding H to H, Z always yields 1.

Program `esempi/E26_compose.py`

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.QuantumCircuit>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.Parameter>

## 073. The inverse of a unitary sequence

A final measurement starting from $\lvert 0\rangle$ tests the return of that input alone. Operator(...).data supplies the full matrix. np.allclose compares it element by element with I within numerical tolerances, testing the operator on all inputs. Measurement and reset discard quantum information and have no unitary inverse.

The circuit always returns 0. Comparing the complete matrix with I also checks the identity on all inputs within the numerical tolerances of np.allclose.

Program `esempi/E27_circuito_inverso.py`

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.QuantumCircuit>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.Parameter>

## 074. Composition restores the initial state

A final measurement starting from $\lvert 0\rangle$ tests the return of that input alone. Operator(...).data supplies the full matrix. np.allclose compares it element by element with I within numerical tolerances, testing the operator on all inputs. Measurement and reset discard quantum information and have no unitary inverse.

The circuit always returns 0. Comparing the complete matrix with I also checks the identity on all inputs within the numerical tolerances of np.allclose.

Program `esempi/E27_circuito_inverso.py`

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.QuantumCircuit>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.Parameter>

## 075. Building a controlled gate from a circuit

to_gate requires a description compatible with a unitary gate. The control method adds a quantum control. Argument order in append maps gate wires to circuit qubits. This generalizes to more complex unitary subcircuits. With U=X, a plus control and a zero target become the normalized superposition of 00 and 11, the Bell state Phi+.

The controlled gate uses two qubits. With U=X, a control in $\lvert +\rangle$ and a target in $\lvert 0\rangle$, it prepares the Bell state Phi+. It neither checks a Python value nor measures the control.

Program `esempi/E28_porta_controllata.py`

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.QuantumCircuit>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.Parameter>

## 076. The control remains coherent

to_gate requires a description compatible with a unitary gate. The control method adds a quantum control. Argument order in append maps gate wires to circuit qubits. This generalizes to more complex unitary subcircuits. With U=X, a plus control and a zero target become the normalized superposition of 00 and 11, the Bell state Phi+.

The controlled gate uses two qubits. With U=X, a control in $\lvert +\rangle$ and a target in $\lvert 0\rangle$, it prepares the Bell state Phi+. It neither checks a Python value nor measures the control.

Program `esempi/E28_porta_controllata.py`

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.QuantumCircuit>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.Parameter>

## 077. One description, multiple parameter values

assign_parameters binds a value to a Parameter object. An explicit mapping avoids relying on name order for multiple parameters. The symbolic variable represents a value fixed before execution, distinct from a bit obtained by an intermediate measurement.

The endpoints give deterministic outcomes. At pi/2 the theoretical probability is 1/2 and the sample may differ. The template retains a free parameter because each assignment created a copy.

Program `esempi/E29_parametri.py`

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.QuantumCircuit>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.Parameter>

## 078. Frequencies follow the assigned angle

assign_parameters binds a value to a Parameter object. An explicit mapping avoids relying on name order for multiple parameters. The symbolic variable represents a value fixed before execution, distinct from a bit obtained by an intermediate measurement.

The endpoints give deterministic outcomes. At pi/2 the theoretical probability is 1/2 and the sample may differ. The template retains a free parameter because each assignment created a copy.

Program `esempi/E29_parametri.py`

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.QuantumCircuit>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.Parameter>

## 079. Execution, control, and verification

Section opener. The TikZ illustration is conceptual and does not specify an executable circuit.

## 080. Three forms of control

The distinction is where the decision occurs. An if_test block contains quantum instructions, and its condition depends on classical memory. A CX control is part of the joint quantum state. Measuring it first generally changes circuit behavior. Dynamic construct support depends on the backend and device.

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/guides/classical-feedforward-and-control-flow>
- <https://quantum.cloud.ibm.com/docs/en/guides/transpiler-stages>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.quantum_info.Operator>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.primitives.StatevectorSampler>

## 081. Compilation and verification

The compiler analogy concerns representations and transformations that preserve semantics. Matrix checks suit small examples because the dimension grows exponentially. Tests on a few inputs or a sample of measurements generally cannot certify every circuit behavior.

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/guides/classical-feedforward-and-control-flow>
- <https://quantum.cloud.ibm.com/docs/en/guides/transpiler-stages>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.quantum_info.Operator>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.primitives.StatevectorSampler>

## 082. A correction after measurement

The with qc.if_test construct inserts a conditional block in the circuit. At construction time Python runs the body to record its instructions. The measurement determines whether they execute. An ordinary Python if cannot read an outcome that the device has yet to produce. Counts vary, but c1=0 is deterministic in the ideal model.

The left character is always 0 because it represents c1, the measurement after correction. The two keys distinguish the earlier outcomes without overwriting c0.

Program `esempi/E30_controllo_classico.py`

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/guides/classical-feedforward-and-control-flow>
- <https://quantum.cloud.ibm.com/docs/en/guides/transpiler-stages>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.quantum_info.Operator>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.primitives.StatevectorSampler>

## 083. After correction c1 always reads 0

The with qc.if_test construct inserts a conditional block in the circuit. At construction time Python runs the body to record its instructions. The measurement determines whether they execute. An ordinary Python if cannot read an outcome that the device has yet to produce. Counts vary, but c1=0 is deterministic in the ideal model.

The left character is always 0 because it represents c1, the measurement after correction. The two keys distinguish the earlier outcomes without overwriting c0.

Program `esempi/E30_controllo_classico.py`

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/guides/classical-feedforward-and-control-flow>
- <https://quantum.cloud.ibm.com/docs/en/guides/transpiler-stages>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.quantum_info.Operator>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.primitives.StatevectorSampler>

## 084. Resetting a correlated qubit

Ignoring the internal reset outcome gives an equal mixture of $\lvert 00\rangle$ and $\lvert 10\rangle$ in q1 q0 order. Reset is nonunitary. No inverse can restore the pair without additional information and resources. AerSimulator handles this evolution. A single global pure state cannot describe the mixture.

Keys 00 and 10 share the rightmost zero associated with q0. Local reset prepares q0 in zero and leaves q1 mixed. The register as a whole has yet to return to its input.

Program `esempi/E31_reset_locale.py`

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/guides/classical-feedforward-and-control-flow>
- <https://quantum.cloud.ibm.com/docs/en/guides/transpiler-stages>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.quantum_info.Operator>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.primitives.StatevectorSampler>

## 085. Reset changes correlations

Ignoring the internal reset outcome gives an equal mixture of $\lvert 00\rangle$ and $\lvert 10\rangle$ in q1 q0 order. Reset is nonunitary. No inverse can restore the pair without additional information and resources. AerSimulator handles this evolution. A single global pure state cannot describe the mixture.

Keys 00 and 10 share the rightmost zero associated with q0. Local reset prepares q0 in zero and leaves q1 mixed. The register as a whole has yet to return to its input.

Program `esempi/E31_reset_locale.py`

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/guides/classical-feedforward-and-control-flow>
- <https://quantum.cloud.ibm.com/docs/en/guides/transpiler-stages>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.quantum_info.Operator>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.primitives.StatevectorSampler>

## 086. Inspecting amplitudes with Statevector

The simulator provides a numerical state representation. A device provides outcomes from repeated preparations. Statevector.equiv compares states up to global phase. The plus and minus vectors differ in relative phase, which affects subsequent interference. Representation cost grows exponentially with qubit count.

Equal amplitude magnitudes give equal probabilities. The relative sign distinguishes the states. An X measurement would separate them with certainty.

Program `esempi/E32_diagnostica_fase.py`

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/guides/classical-feedforward-and-control-flow>
- <https://quantum.cloud.ibm.com/docs/en/guides/transpiler-stages>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.quantum_info.Operator>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.primitives.StatevectorSampler>

## 087. Equal probabilities in the Z basis

The simulator provides a numerical state representation. A device provides outcomes from repeated preparations. Statevector.equiv compares states up to global phase. The plus and minus vectors differ in relative phase, which affects subsequent interference. Representation cost grows exponentially with qubit count.

Equal amplitude magnitudes give equal probabilities. The relative sign distinguishes the states. An X measurement would separate them with certainty.

Program `esempi/E32_diagnostica_fase.py`

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/guides/classical-feedforward-and-control-flow>
- <https://quantum.cloud.ibm.com/docs/en/guides/transpiler-stages>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.quantum_info.Operator>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.primitives.StatevectorSampler>

## 088. A test for phase errors

Testing basis states separately and comparing outputs up to global phase can miss errors. Such phases can become relative in superposition. Three inputs expose the Z defect here. They cannot certify an arbitrary circuit in general.

The faulty version passes the tests on 0 and 1 because it changes at most a global phase on each. The + input reveals the error when its components acquire a relative phase.

Program `esempi/E33_test_di_fase.py`

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/guides/classical-feedforward-and-control-flow>
- <https://quantum.cloud.ibm.com/docs/en/guides/transpiler-stages>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.quantum_info.Operator>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.primitives.StatevectorSampler>

## 089. Relative phases and the limits of basis tests

Testing basis states separately and comparing outputs up to global phase can miss errors. Such phases can become relative in superposition. Three inputs expose the Z defect here. They cannot certify an arbitrary circuit in general.

The faulty version passes the tests on 0 and 1 because it changes at most a global phase on each. The + input reveals the error when its components acquire a relative phase.

Program `esempi/E33_test_di_fase.py`

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/guides/classical-feedforward-and-control-flow>
- <https://quantum.cloud.ibm.com/docs/en/guides/transpiler-stages>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.quantum_info.Operator>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.primitives.StatevectorSampler>

## 090. Changing the gate basis

This example isolates basis translation. The next adds connectivity. Setting optimization_level=0 exposes the decomposition without further optimization. The Operator check suits small unitary circuits and needs exponential memory. Logical depth and device execution time are different quantities.

Count and depth change because a single gate may require multiple instructions in the new basis. Comparing operators confirms equivalence up to global phase.

Program `esempi/E34_base_di_porte.py`

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/guides/classical-feedforward-and-control-flow>
- <https://quantum.cloud.ibm.com/docs/en/guides/transpiler-stages>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.quantum_info.Operator>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.primitives.StatevectorSampler>

## 091. The transformation remains equivalent

This example isolates basis translation. The next adds connectivity. Setting optimization_level=0 exposes the decomposition without further optimization. The Operator check suits small unitary circuits and needs exponential memory. Logical depth and device execution time are different quantities.

Count and depth change because a single gate may require multiple instructions in the new basis. Comparing operators confirms equivalence up to global phase.

Program `esempi/E34_base_di_porte.py`

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/guides/classical-feedforward-and-control-flow>
- <https://quantum.cloud.ibm.com/docs/en/guides/transpiler-stages>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.quantum_info.Operator>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.primitives.StatevectorSampler>

## 092. The cost of connectivity

Layout lists map logical to physical indices. Here routing swaps the states on physical qubits 0 and 1, then applies CX to 1 and 2. Operator.from_circuit includes the layout in the comparison. Different optimizations or initial layouts could change both cost and mapping. These figures describe the specified configuration.

One logical CX becomes four CX gates, three of which implement a SWAP. The final map locates each logical state. We need that map to verify equivalence.

Program `esempi/E35_connettivita.py`

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/guides/classical-feedforward-and-control-flow>
- <https://quantum.cloud.ibm.com/docs/en/guides/transpiler-stages>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.quantum_info.Operator>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.primitives.StatevectorSampler>

## 093. States change position

Layout lists map logical to physical indices. Here routing swaps the states on physical qubits 0 and 1, then applies CX to 1 and 2. Operator.from_circuit includes the layout in the comparison. Different optimizations or initial layouts could change both cost and mapping. These figures describe the specified configuration.

One logical CX becomes four CX gates, three of which implement a SWAP. The final map locates each logical state. We need that map to verify equivalence.

Program `esempi/E35_connettivita.py`

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/guides/classical-feedforward-and-control-flow>
- <https://quantum.cloud.ibm.com/docs/en/guides/transpiler-stages>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.quantum_info.Operator>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.primitives.StatevectorSampler>

## 094. Sampling with a V2 primitive

The V2 primitive returns one result per submitted item. Each classical register has a BitArray. We introduce the interface while retaining AerSimulator as our main tool. Local sampling requires no cloud account. Counts come from simulated measurements. StatevectorSampler does not support intermediate measurements.

The register name identifies the esiti field. The BitArray stores samples and get_counts aggregates them. This backend cannot perform the intermediate measurements used earlier.

Program `esempi/E36_sampler_v2.py`

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/guides/classical-feedforward-and-control-flow>
- <https://quantum.cloud.ibm.com/docs/en/guides/transpiler-stages>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.quantum_info.Operator>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.primitives.StatevectorSampler>

## 095. One BitArray per classical register

The V2 primitive returns one result per submitted item. Each classical register has a BitArray. We introduce the interface while retaining AerSimulator as our main tool. Local sampling requires no cloud account. Counts come from simulated measurements. StatevectorSampler does not support intermediate measurements.

The register name identifies the esiti field. The BitArray stores samples and get_counts aggregates them. This backend cannot perform the intermediate measurements used earlier.

Program `esempi/E36_sampler_v2.py`

**Sources**

- <https://quantum.cloud.ibm.com/docs/en/guides/classical-feedforward-and-control-flow>
- <https://quantum.cloud.ibm.com/docs/en/guides/transpiler-stages>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.quantum_info.Operator>
- <https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.primitives.StatevectorSampler>

## 096. Reversible oracles

Section opener. The TikZ illustration is conceptual and does not specify an executable circuit.

## 097. The oracle query model

A query advantage alone does not establish a time advantage on a device. Include construction, compilation, and oracle cost. Classical simulation time measures neither query count nor execution time on quantum hardware.

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/introduction>

## 098. Reversible access to a function

We name registers x and y independently of native string order. In program output the higher-index ancilla appears on the left. Tests distinguish the builder, which knows the function, from the solver, which receives only the oracle.

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/introduction>

## 099. The contract of an oracle

The display order lets us read x and y separately. The test first checks native counts in c1 c0 order. XOR makes the transformation invertible even if the classical function loses information.

The four rows check both values of y. If y starts at one the oracle can take it to zero. The output y XOR f(x) depends on the initial target value.

Program `esempi/E37_contratto_oracolo.py`

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/introduction>

## 100. Updating the target with y XOR f(x)

The display order lets us read x and y separately. The test first checks native counts in c1 c0 order. XOR makes the transformation invertible even if the classical function loses information.

The four rows check both values of y. If y starts at one the oracle can take it to zero. The output y XOR f(x) depends on the initial target value.

Program `esempi/E37_contratto_oracolo.py`

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/introduction>

## 101. Applying the same oracle twice

For a fixed Boolean function, the map from (x,y) to (x,y XOR f(x)) is an involution. Tests on basis inputs check the permutation implemented by Toffoli. Basis measurements alone could miss phase errors in an arbitrary gate.

Every input returns unchanged after two calls. Applying XOR with the same quantity twice cancels its effect. This oracle is its own inverse.

Program `esempi/E38_oracolo_due_volte.py`

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/introduction>

## 102. Two oracle calls give the identity

For a fixed Boolean function, the map from (x,y) to (x,y XOR f(x)) is an involution. Tests on basis inputs check the permutation implemented by Toffoli. Basis measurements alone could miss phase errors in an arbitrary gate.

Every input returns unchanged after two calls. Applying XOR with the same quantity twice cancels its effect. This oracle is its own inverse.

Program `esempi/E38_oracolo_due_volte.py`

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/introduction>

## 103. Relative phase with a minus target

The minus state is an eigenstate of X with eigenvalue -1. This explains phase kickback. Although CNOT acts on the target, the sign is relative between input branches. The relation holds for any Boolean function f whose oracle updates the target by y XOR f(x).

The input qubit measures 1 on every repetition. The target stays in the minus state and the joint state remains a product.

Program `esempi/E39_fase_oracolo.py`

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/introduction>

## 104. Phase kickback gives outcome 1

The minus state is an eigenstate of X with eigenvalue -1. This explains phase kickback. Although CNOT acts on the target, the sign is relative between input branches. The relation holds for any Boolean function f whose oracle updates the target by y XOR f(x).

The input qubit measures 1 on every repetition. The target stays in the minus state and the joint state remains a product.

Program `esempi/E39_fase_oracolo.py`

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/introduction>

## 105. Uncomputing the ancilla coherently

The sequence computes parity, applies Z to the ancilla, and applies the inverse computation. Replacing the inverse with reset generally changes the coherent transformation on the data. Here the phase is (-1) raised to x0 XOR x1, so the final Hadamards produce 11.

String 011 follows c2 c1 c0 order. The ancilla is zero and both data bits are one. Uncomputation removed the temporary value while preserving the phase.

Program `esempi/E40_calcolo_e_cancellazione.py`

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/introduction>

## 106. The data keep the phase and the ancilla returns to zero

The sequence computes parity, applies Z to the ancilla, and applies the inverse computation. Replacing the inverse with reset generally changes the coherent transformation on the data. Here the phase is (-1) raised to x0 XOR x1, so the final Hadamards produce 11.

String 011 follows c2 c1 c0 order. The ancilla is zero and both data bits are one. Uncomputation removed the temporary value while preserving the phase.

Program `esempi/E40_calcolo_e_cancellazione.py`

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/introduction>

## 107. Deutsch

Section opener. The TikZ illustration is conceptual and does not specify an executable circuit.

## 108. The promise defines the problem

The promise is a precondition. Neither simulator nor compiler checks it. Two-bit AND is neither constant nor balanced. The Deutsch–Jozsa comparison illustrates why the outcome outside the promise cannot justify classification. The Q# discussion includes AND and its program runs Costante and Parita. The Qiskit lab also runs AND.

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-algorithm>
- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-jozsa-algorithm>

## 109. Counting queries

This is an exact, noiseless query comparison. A classical simulation does not automatically gain a time advantage. Each shot repeats the experiment, including the oracle call.

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-algorithm>
- <https://learning.quantum.ibm.com/course/fundamentals-of-quantum-algorithms/quantum-query-algorithms>

## 110. The four functions in Deutsch’s problem

This entirely classical program specifies the problem. We will compare the number of oracle calls, independently of the time spent compiling or simulating these small circuits.

The XOR column gives the answer. An exact classical comparison needs two queries because both classes remain possible after reading just one value.

Program `esempi/E41_deutsch_problema.py`

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-algorithm>
- <https://learning.quantum.ibm.com/course/fundamentals-of-quantum-algorithms/quantum-query-algorithms>

## 111. The property we seek is parity

This entirely classical program specifies the problem. We will compare the number of oracle calls, independently of the time spent compiling or simulating these small circuits.

The XOR column gives the answer. An exact classical comparison needs two queries because both classes remain possible after reading just one value.

Program `esempi/E41_deutsch_problema.py`

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-algorithm>
- <https://learning.quantum.ibm.com/course/fundamentals-of-quantum-algorithms/quantum-query-algorithms>

## 112. One construction for all four oracles

The identity f(x)=f(0) XOR ((f(0) XOR f(1)) AND x) directly gives an optional X and an optional CNOT. The test harness knows the table to check the builder. The solver in the next example receives only the resulting circuit.

Each oracle passes four tests, one for each pair (x,y). The two if statements in the builder select which X and CNOT gates to include.

Program `esempi/E42_deutsch_oracoli.py`

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-algorithm>
- <https://learning.quantum.ibm.com/course/fundamentals-of-quantum-algorithms/quantum-query-algorithms>

## 113. Testing the four oracles on basis inputs

The identity f(x)=f(0) XOR ((f(0) XOR f(1)) AND x) directly gives an optional X and an optional CNOT. The test harness knows the table to check the builder. The solver in the next example receives only the resulting circuit.

Each oracle passes four tests, one for each pair (x,y). The two if statements in the builder select which X and CNOT gates to include.

Program `esempi/E42_deutsch_oracoli.py`

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-algorithm>
- <https://learning.quantum.ibm.com/course/fundamentals-of-quantum-algorithms/quantum-query-algorithms>

## 114. Deutsch’s circuit

With the target in the minus state, the oracle introduces signs $(-1)^{f(0)}$ and $(-1)^{f(1)}$ in the input amplitudes. The final Hadamard reveals their difference. The algorithm recovers table parity without producing both values separately. The solver neither reads f0 and f1 nor inspects the gates inside the oracle.

Zero identifies the two constant functions and one the two balanced functions. Each run queries the oracle once. The 64 shots repeat the test. One suffices for the ideal answer.

Program `esempi/E43_deutsch_risolutore.py`

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-algorithm>
- <https://learning.quantum.ibm.com/course/fundamentals-of-quantum-algorithms/quantum-query-algorithms>

## 115. One query per run

With the target in the minus state, the oracle introduces signs $(-1)^{f(0)}$ and $(-1)^{f(1)}$ in the input amplitudes. The final Hadamard reveals their difference. The algorithm recovers table parity without producing both values separately. The solver neither reads f0 and f1 nor inspects the gates inside the oracle.

Zero identifies the two constant functions and one the two balanced functions. Each run queries the oracle once. The 64 shots repeat the test. One suffices for the ideal answer.

Program `esempi/E43_deutsch_risolutore.py`

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-algorithm>
- <https://learning.quantum.ibm.com/course/fundamentals-of-quantum-algorithms/quantum-query-algorithms>

## 116. A preparation that changes the answer

The error is deliberate and executable. Both tests give deterministic outcomes in the ideal model, so noise and statistical variation play no role. The error concerns the encoding of the function in phases before measurement.

A plus target gives zero even for this balanced function. The circuit fails to distinguish it from a constant because X preserves the plus state.

Program `esempi/E44_deutsch_bersaglio.py`

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-algorithm>
- <https://learning.quantum.ibm.com/course/fundamentals-of-quantum-algorithms/quantum-query-algorithms>

## 117. No phase kickback with a plus target

The error is deliberate and executable. Both tests give deterministic outcomes in the ideal model, so noise and statistical variation play no role. The error concerns the encoding of the function in phases before measurement.

A plus target gives zero even for this balanced function. The circuit fails to distinguish it from a constant because X preserves the plus state.

Program `esempi/E44_deutsch_bersaglio.py`

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-algorithm>
- <https://learning.quantum.ibm.com/course/fundamentals-of-quantum-algorithms/quantum-query-algorithms>

## 118. Deutsch–Jozsa and the promise on the function

For a constant function the amplitude of 00 has magnitude one. For a balanced function the signs sum to zero. Two-bit AND has three zeros and a single 1 in its table. The theoretical probability of 00 is one quarter. Each other string has the same probability.

Constant and parity functions satisfy the promise. AND violates it and can produce 00 despite being nonconstant. Without the assumption this result loses its guaranteed meaning.

Program `esempi/E45_deutsch_jozsa.py`

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-algorithm>
- <https://learning.quantum.ibm.com/course/fundamentals-of-quantum-algorithms/quantum-query-algorithms>

## 119. Outcome 00 outside the promise

For a constant function the amplitude of 00 has magnitude one. For a balanced function the signs sum to zero. Two-bit AND has three zeros and a single 1 in its table. The theoretical probability of 00 is one quarter. Each other string has the same probability.

Constant and parity functions satisfy the promise. AND violates it and can produce 00 despite being nonconstant. Without the assumption this result loses its guaranteed meaning.

Program `esempi/E45_deutsch_jozsa.py`

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-algorithm>
- <https://learning.quantum.ibm.com/course/fundamentals-of-quantum-algorithms/quantum-query-algorithms>

## 120. Bernstein–Vazirani

Section opener. The TikZ illustration is conceptual and does not specify an executable circuit.

## 121. A linear promise on bits

The family includes s=0, the constant zero function. An exact classical algorithm can query vectors with a single one to learn each component separately. The quantum circuit recovers the string with one query in the ideal model.

**Sources**

- <https://learning.quantum.ibm.com/course/fundamentals-of-quantum-algorithms/quantum-query-algorithms>

## 122. The family of hidden parities

The binary dot product is the parity of products of corresponding bits. This Python function specifies the problem family and supports testing. The quantum solver never calls it or receives the hidden string.

Rows differing only in x0 have equal results. We print x2 x1 x0 to match binary integer notation and subsequent measurements.

Program `esempi/E46_bv_parita_classica.py`

**Sources**

- <https://learning.quantum.ibm.com/course/fundamentals-of-quantum-algorithms/quantum-query-algorithms>

## 123. For s=110 the contributing bits are x2 and x1

The binary dot product is the parity of products of corresponding bits. This Python function specifies the problem family and supports testing. The quantum solver never calls it or receives the hidden string.

Rows differing only in x0 have equal results. We print x2 x1 x0 to match binary integer notation and subsequent measurements.

Program `esempi/E46_bv_parita_classica.py`

**Sources**

- <https://learning.quantum.ibm.com/course/fundamentals-of-quantum-algorithms/quantum-query-algorithms>

## 124. A reversible circuit for parity

The builder knows the secret because it generates the problem instance. This knowledge stays in the test harness. For mask 110, controls are q1 and q2 because mask bit i corresponds to qubit i.

For s=110 and x=101 the parity is one. A target starting at one changes to zero and the data register retains 101. The target is the first bit in the string.

Program `esempi/E47_bv_oracolo.py`

**Sources**

- <https://learning.quantum.ibm.com/course/fundamentals-of-quantum-algorithms/quantum-query-algorithms>

## 125. The target accumulates the selected contributions

The builder knows the secret because it generates the problem instance. This knowledge stays in the test harness. For mask 110, controls are q1 and q2 because mask bit i corresponds to qubit i.

For s=110 and x=101 the parity is one. A target starting at one changes to zero and the data register retains 101. The target is the first bit in the string.

Program `esempi/E47_bv_oracolo.py`

**Sources**

- <https://learning.quantum.ibm.com/course/fundamentals-of-quantum-algorithms/quantum-query-algorithms>

## 126. Testing the entire basis

Linearity extends equality on the basis to every superposition. np.allclose allows numerical tolerance. Only the simulator test sees amplitudes. It passes no data to the Bernstein–Vazirani solver.

The 16 comparisons check the transformation on a basis of the space. Inspecting amplitudes also catches unwanted signs that Z basis counts alone would hide.

Program `esempi/E48_bv_verifica_oracolo.py`

**Sources**

- <https://learning.quantum.ibm.com/course/fundamentals-of-quantum-algorithms/quantum-query-algorithms>

## 127. The contract also holds for y equal to one

Linearity extends equality on the basis to every superposition. np.allclose allows numerical tolerance. Only the simulator test sees amplitudes. It passes no data to the Bernstein–Vazirani solver.

The 16 comparisons check the transformation on a basis of the space. Inspecting amplitudes also catches unwanted signs that Z basis counts alone would hide.

Program `esempi/E48_bv_verifica_oracolo.py`

**Sources**

- <https://learning.quantum.ibm.com/course/fundamentals-of-quantum-algorithms/quantum-query-algorithms>

## 128. Recovering the hidden string

The phase $(-1)^{s\cdot x}$ factors into contributions from individual bits. The final Hadamards turn the data register into the basis state s. We compare one query with n classical queries, excluding instance construction and simulation.

A single shot returns 110 in the ideal model. Integer conversion preserves bit significance because measurements map qi to ci and the display order is c2 c1 c0.

Program `esempi/E49_bv_risolutore.py`

**Sources**

- <https://learning.quantum.ibm.com/course/fundamentals-of-quantum-algorithms/quantum-query-algorithms>

## 129. One measurement gives 110

The phase $(-1)^{s\cdot x}$ factors into contributions from individual bits. The final Hadamards turn the data register into the basis state s. We compare one query with n classical queries, excluding instance construction and simulation.

A single shot returns 110 in the ideal model. Integer conversion preserves bit significance because measurements map qi to ci and the display order is c2 c1 c0.

Program `esempi/E49_bv_risolutore.py`

**Sources**

- <https://learning.quantum.ibm.com/course/fundamentals-of-quantum-algorithms/quantum-query-algorithms>

## 130. Testing all three-bit strings

A palindrome such as 101 can hide ordering errors because it equals its reverse. The exhaustive three-bit test checks this detail and includes the constant zero instance. The algebraic analysis provides the proof for arbitrary size.

Each instance uses one shot. The table highlights 000 with no CNOT gates and 111 with all controls active. Cases 011 and 110 reveal any reversal of bit order.

Program `esempi/E50_bv_tutti_i_segreti.py`

**Sources**

- <https://learning.quantum.ibm.com/course/fundamentals-of-quantum-algorithms/quantum-query-algorithms>

## 131. Eight instances with the same solver

A palindrome such as 101 can hide ordering errors because it equals its reverse. The exhaustive three-bit test checks this detail and includes the constant zero instance. The algebraic analysis provides the proof for arbitrary size.

Each instance uses one shot. The table highlights 000 with no CNOT gates and 111 with all controls active. Cases 011 and 110 reveal any reversal of bit order.

Program `esempi/E50_bv_tutti_i_segreti.py`

**Sources**

- <https://learning.quantum.ibm.com/course/fundamentals-of-quantum-algorithms/quantum-query-algorithms>

## 132. Simon

Section opener. The TikZ illustration is conceptual and does not specify an executable circuit.

## 133. Classical work after measurement

We assume a nonzero period. We need n−1 independent constraints. The number of samples is random and a finite limit cannot guarantee that we reach the required rank.

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/simon-algorithm>

## 134. The promise of an XOR period

The example uses three input and three output bits. Period 101 appears in the specification and oracle tests. The solver must infer it. The general version of Simon’s problem also allows the injective case s=0. We explicitly exclude it and stop sampling at rank n-1.

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/simon-algorithm>
- <https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering>
- <https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.AerSimulator.html>

## 135. How interference produces a constraint

The formula shows the common factor for each input pair, omitting overall normalization. The parenthesis vanishes when s·y=1. The algorithm alternates quantum sampling and classical algebra. In the ideal model the mean number of samples grows linearly with n. Classical simulation cost differs from quantum query complexity.

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/simon-algorithm>
- <https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering>
- <https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.AerSimulator.html>

## 136. The dot product on bits

Here the period 101 is known because we are practicing algebra. Later we use it to build the oracle and verify external tests. The solver must infer it from samples. Strings list bits from most to least significant, as in our counts. Distinguish the zero sample y=000, which adds no useful equation, from the solution s=000, which the promise excludes.

The printed vectors satisfy y0 XOR y2 = 0. Sample y=000 yields 0·s=0, true for every candidate s. It rules out no possible period.

Program `esempi/E51_prodotto_binario.py`

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/simon-algorithm>
- <https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering>
- <https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.AerSimulator.html>

## 137. Four vectors orthogonal to 101

Here the period 101 is known because we are practicing algebra. Later we use it to build the oracle and verify external tests. The solver must infer it from samples. Strings list bits from most to least significant, as in our counts. Distinguish the zero sample y=000, which adds no useful equation, from the solution s=000, which the promise excludes.

The printed vectors satisfy y0 XOR y2 = 0. Sample y=000 yields 0·s=0, true for every candidate s. It rules out no possible period.

Program `esempi/E51_prodotto_binario.py`

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/simon-algorithm>
- <https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering>
- <https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.AerSimulator.html>

## 138. Independent constraints

The dictionary maps each pivot index to a row reduced using the existing rows. Its size is the rank over GF(2). Reconstruction sets the sole free variable to one and determines pivot variables in increasing index order. Numerical rank over the real or complex numbers would use a different field.

The zero sample and the second occurrence of 111 leave the rank unchanged. Two independent rows determine a unique nonzero three-bit period.

Program `esempi/E52_rango_binario.py`

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/simon-algorithm>
- <https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering>
- <https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.AerSimulator.html>

## 139. Recovering the period from the basis

The dictionary maps each pivot index to a row reduced using the existing rows. Its size is the rank over GF(2). Reconstruction sets the sole free variable to one and determines pivot variables in increasing index order. Numerical rank over the real or complex numbers would use a different field.

The zero sample and the second occurrence of 111 leave the rank unchanged. Two independent rows determine a unique nonzero three-bit period.

Program `esempi/E52_rango_binario.py`

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/simon-algorithm>
- <https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering>
- <https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.AerSimulator.html>

## 140. The rank increases only twice

The dictionary maps each pivot index to a row reduced using the existing rows. Its size is the rank over GF(2). Reconstruction sets the sole free variable to one and determines pivot variables in increasing index order. Numerical rank over the real or complex numbers would use a different field.

The zero sample and the second occurrence of 111 leave the rank unchanged. Two independent rows determine a unique nonzero three-bit period.

Program `esempi/E52_rango_binario.py`

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/simon-algorithm>
- <https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering>
- <https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.AerSimulator.html>

## 141. Pairs that share an output

We assume s is nonzero. A constant function on three bits would violate the promise because its only output would have eight preimages. The exhaustive check tests a small example. Giving it to the solver would reveal the entire function.

Inputs 000 and 101 share output 000. The other collisions have the same XOR offset. Checking all 64 pairs verifies the required collisions and excludes additional ones.

Program `esempi/E53_promessa_simon.py`

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/simon-algorithm>
- <https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering>
- <https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.AerSimulator.html>

## 142. The table contains four pairs

We assume s is nonzero. A constant function on three bits would violate the promise because its only output would have eight preimages. The exhaustive check tests a small example. Giving it to the solver would reveal the entire function.

Inputs 000 and 101 share output 000. The other collisions have the same XOR offset. Checking all 64 pairs verifies the required collisions and excludes additional ones.

Program `esempi/E53_promessa_simon.py`

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/simon-algorithm>
- <https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering>
- <https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.AerSimulator.html>

## 143. A reversible six-qubit oracle

Qubits 0, 1, and 2 hold data. Qubits 3, 4, and 5 hold the output. Qubit q5 stays unchanged because bit 2 of f(x) is zero. Z basis tests check outputs but miss spurious relative phases. Here CNOT gates alone implement the permutation without introducing such phases.

All 64 basis inputs (x,z) pass. The classical function has collisions. The joint transformation preserves x and remains reversible.

Program `esempi/E54_oracolo_simon.py`

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/simon-algorithm>
- <https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering>
- <https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.AerSimulator.html>

## 144. Testing every ancilla value

Qubits 0, 1, and 2 hold data. Qubits 3, 4, and 5 hold the output. Qubit q5 stays unchanged because bit 2 of f(x) is zero. Z basis tests check outputs but miss spurious relative phases. Here CNOT gates alone implement the permutation without introducing such phases.

All 64 basis inputs (x,z) pass. The classical function has collisions. The joint transformation preserves x and remains reversible.

Program `esempi/E54_oracolo_simon.py`

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/simon-algorithm>
- <https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering>
- <https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.AerSimulator.html>

## 145. A sample from the orthogonal subspace

Omitting measurement of the second register gives the same marginal distribution on the first as measuring the second and ignoring its result. The ancilla register starts at zero here. Deutsch and Bernstein–Vazirani use one ancilla with opposite amplitudes. The simulator seed is 0 and the sample is 010.

Qiskit returns the string in c2, c1, c0 order. The following list uses increasing indices. Sample 010 imposes s1 = 0 and leaves three possible nonzero periods.

Program `esempi/E55_campione_simon.py`

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/simon-algorithm>
- <https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering>
- <https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.AerSimulator.html>

## 146. The measured string represents an equation

Omitting measurement of the second register gives the same marginal distribution on the first as measuring the second and ignoring its result. The ancilla register starts at zero here. Deutsch and Bernstein–Vazirani use one ancilla with opposite amplitudes. The simulator seed is 0 and the sample is 010.

Qiskit returns the string in c2, c1, c0 order. The following list uses increasing indices. Sample 010 imposes s1 = 0 and leaves three possible nonzero periods.

Program `esempi/E55_campione_simon.py`

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/simon-algorithm>
- <https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering>
- <https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.AerSimulator.html>

## 147. Repeated samples and rank growth

We deliberately request eight runs in a batch and read simulator memory in the returned order. The next program makes one attempt at a time and stops once the rank suffices. The seed controls simulator reproducibility.

The first two samples shown reach rank 2. The others leave the solution space unchanged. The experiment still uses eight runs even though fewer would have sufficed.

Program `esempi/E56_raccolta_vincoli.py`

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/simon-algorithm>
- <https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering>
- <https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.AerSimulator.html>

## 148. Eight measurements yield fewer independent equations

We deliberately request eight runs in a batch and read simulator memory in the returned order. The next program makes one attempt at a time and stops once the rank suffices. The seed controls simulator reproducibility.

The first two samples shown reach rank 2. The others leave the solution space unchanged. The experiment still uses eight runs even though fewer would have sufficed.

Program `esempi/E56_raccolta_vincoli.py`

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/simon-algorithm>
- <https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering>
- <https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.AerSimulator.html>

## 149. A solver with a stopping rule

The loop implements classical control between separate runs. Each call to run prepares the circuit afresh and queries the oracle once. The solver cannot access the classical function, read the state vector, or see the solution. Returning None distinguishes insufficient data from a zero period.

At rank 2 one variable remains free. The nonzero period promise selects 101 from the two solutions. A limit of 16 attempts cannot guarantee success for every sample sequence.

Program `esempi/E57_risolutore_simon.py`

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/simon-algorithm>
- <https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering>
- <https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.AerSimulator.html>

## 150. Recovering period 101 at rank 2

The loop implements classical control between separate runs. Each call to run prepares the circuit afresh and queries the oracle once. The solver cannot access the classical function, read the state vector, or see the solution. Returning None distinguishes insufficient data from a zero period.

At rank 2 one variable remains free. The nonzero period promise selects 101 from the two solutions. A limit of 16 attempts cannot guarantee success for every sample sequence.

Program `esempi/E57_risolutore_simon.py`

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/simon-algorithm>
- <https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering>
- <https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.AerSimulator.html>

## 151. When the data are insufficient

The same branch can occur with a positive limit if samples are zero or dependent. Raising the limit improves the chance of obtaining a sufficient basis. No finite number of attempts guarantees it. The caller can retry or report an incomplete result.

The program exits normally and reports insufficient data. Returning 000 would be incorrect because the promise excludes the zero period.

Program `esempi/E58_dati_insufficienti.py`

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/simon-algorithm>
- <https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering>
- <https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.AerSimulator.html>

## 152. No measurements and no period reported

The same branch can occur with a positive limit if samples are zero or dependent. Raising the limit improves the chance of obtaining a sufficient basis. No finite number of attempts guarantees it. The caller can retry or report an incomplete result.

The program exits normally and reports insufficient data. Returning 000 would be incorrect because the promise excludes the zero period.

Program `esempi/E58_dati_insufficienti.py`

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/simon-algorithm>
- <https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering>
- <https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.AerSimulator.html>
