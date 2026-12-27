# Q# · Language and algorithms

The 142 entries follow the original page numbers. Open the contents on page 143 and selected sources on page 144. Names, comments, and output match the distributed programs. In this guide, qubit 0 appears on the left.

## 001. Q#. Language and algorithms

We assume familiarity with types, functions, scope, and memory. We introduce quantum concepts through the effects of programs.

## 002. From algorithm to program

Present software as a testable description of a procedure. Statistical results require repetitions. Some ideal algorithms need only one run. To assess computational advantage, compare algorithms, costs, and assumptions. The presence of qubits alone establishes no advantage.

**Sources**

- <https://learn.microsoft.com/en-us/azure/quantum/qsharp-overview>

## 003. Q# as a programming language

The QDK includes tools accessible from other languages and environments as well. Distinguish Visual Studio Code from Visual Studio, which early QDK versions used. Our local workflow uses standalone .qs files. Applications with a host are also possible.

**Sources**

- <https://learn.microsoft.com/en-us/azure/quantum/qsharp-overview>
- <https://learn.microsoft.com/en-us/azure/quantum/install-overview-qdk>

## 004. The first QDK preview in 2017

This date marks the public preview announcement with Q#. Microsoft had already begun quantum computing research. Visual Studio and .NET refer to the historical setup. The simulator runs the model on classical hardware, subject to the computer’s memory and time limits.

**Sources**

- <https://azure.microsoft.com/en-us/blog/quantum/2017/12/11/announcing-microsoft-quantum-development-kit/>

## 005. Two generations of the QDK

The official Q# Blog index dates the preview to September 19, 2023, and version 1.0 to January 12, 2024. Historical announcements may contain outdated package names and instructions. Use them for historical context and consult matching documentation for installation. Promotional examples do not establish general performance ratios.

**Sources**

- <https://devblogs.microsoft.com/qsharp/category/qsharp/>
- <https://quantum.microsoft.com/en-us/insights/blogs/introducing-the-microsoft-quantum-development-kit-preview>
- <https://quantum.microsoft.com/en-us/insights/blogs/announcing-v1-0-of-the-microsoft-quantum-development-kit>

## 006. Q#, the QDK, and Azure Quantum

Local simulation works independently of Azure. Submitting Azure Quantum jobs requires an account, subscription, and workspace. Availability and prices depend on the target. The QDK also supports tasks beyond running Q#, including resource estimation for fault-tolerant scenarios using explicit models.

**Sources**

- <https://learn.microsoft.com/en-us/azure/quantum/install-overview-qdk>
- <https://learn.microsoft.com/en-us/azure/quantum/how-to-submit-jobs>
- <https://learn.microsoft.com/en-us/azure/quantum/intro-to-resource-estimation>

## 007. From source to execution

Distinguish local execution from compilation for a QIR target. Internal steps depend on the simulator and environment. Several languages share the QIR interface. Targets must accept the format and profile. Control based on intermediate measurements can require capabilities that some devices lack.

**Sources**

- <https://learn.microsoft.com/en-us/azure/quantum/concepts-qir>
- <https://learn.microsoft.com/en-us/azure/quantum/quantum-computing-target-profiles>

## 008. Types and operation composition in Q#

The distinction between functions and operations differs from the classical and quantum distinction. An operation may use no qubits. Adj and Ctl indicate support for the Adjoint and Controlled functors, subject to conditions on the implementation. Qiskit also supports composition, inversion, and control.

**Sources**

- <https://learn.microsoft.com/en-us/azure/quantum/qsharp-overview>

## 009. Qiskit in the Python ecosystem

The comparison concerns the main teaching interface. The roles overlap. The QDK integrates with Qiskit and Python can call Q#. Qiskit extends beyond IBM hardware and Q# supports practical work. Tool choice alone determines neither efficiency nor portability nor access to particular devices.

**Sources**

- <https://learn.microsoft.com/en-us/azure/quantum/qsharp-overview>
- <https://learn.microsoft.com/en-us/azure/quantum/install-overview-qdk>

## 010. Measurement and simulator diagnostics

A measurement can preserve a state already compatible with its outcome. Apply the measurement rule to determine the change. Complex amplitudes belong to the model. A single measurement cannot reveal them. Simulator diagnostics give no extra physical operations for solving the problem.

**Sources**

- <https://learn.microsoft.com/en-us/azure/quantum/qsharp-overview>

## 011. Prerequisites and method

C++ comparisons help explain types, signatures, and control flow. Keep the ordinary memory model separate from qubits. Each algorithm program runs independently of earlier exercises. Distinguish certain outcomes from probability distributions whose counts may vary between runs.

**Sources**

- <https://learn.microsoft.com/en-us/azure/quantum/qsharp-overview>
- <https://learn.microsoft.com/en-us/azure/quantum/install-overview-qdk>

## 012. Language and resources

The geometric paths suggest how a program acts on resources. This symbolic illustration specifies no executable gate sequence.

## 013. The first qubit

`esempi/E01_Qubit_zero.qs`

Qubit identifies a quantum resource and Result holds classical data. MResetZ preserves the outcome before resetting. Open each standalone .qs file in Visual Studio Code with the Microsoft QDK extension. Select the Unrestricted profile and Run above Main. Keep each Main separate. Run executes once and Histogram repeats the entire program. Terminal panels transcribe output verified with QDK simulator 1.33.1. Main displays its return value without requiring Message. DumpMachine prints diagnostics. In the original palette, indigo marked gates and control, ochre measurement and reset, teal classical computation, and mauve diagnostics. This edition uses blue, amber, mint, and coral respectively.

## 014. Classical syntax in Q# and C++

These syntax fragments illustrate particular similarities. They are incomplete programs and provide no general translation between C++ and Q#. The header <cstdint> defines std::int64_t when the implementation supports an exact 64-bit integer. The range 1..3 visits 1, 2, 3. The guide keeps set for reassigning mutable bindings. C++ rules do not transfer automatically. Int may differ from int. Unit has the value (), while void has no ordinary value.

**Sources**

- <https://learn.microsoft.com/en-us/azure/quantum/user-guide/language/statements/variabledeclarationsandreassignments>
- <https://learn.microsoft.com/en-us/azure/quantum/user-guide/language/typesystem/>

## 015. Function signatures and calls

`esempi/E02_Una_funzione.qs` · `confronto.cpp`

An operation need not be a quantum gate. Quadrato is a function. Main is an operation that uses only classical data here.

## 016. Arrays, loops, and tuples

`esempi/L01_Array_e_tuple.qs`

Main is an operation because it is the entry point, although it uses only classical data and computation. Array elements have the same type. A tuple can combine different types. Here both are Int. We can iterate through values without an index.

**Sources**

- <https://learn.microsoft.com/en-us/azure/quantum/user-guide/language/expressions/iterations>

## 017. A parity function

`esempi/L02_Parita_classica.qs`

Parity is true for an odd number of true entries. An empty array yields false, consistent with the empty sum. The function prepares us for addition modulo two in algorithms. Predict the result for [true, true, true] and run the test.

## 018. Updating an array without aliasing

`esempi/L03_Copia_e_aggiornamento.qs`

Arrays have value semantics. An implementation can avoid unnecessary physical copies while preserving observable behavior. The C++ comparison concerns these effects, independently of allocation strategy. Change index 1 to 0 and try again.

**Sources**

- <https://learn.microsoft.com/en-us/azure/quantum/user-guide/language/expressions/copyandupdateexpressions>

## 019. Calling rules for functions and operations

Declaration category and origin are independent. The rule restricts calls and does not classify purity universally. Diagnostic functions include DumpMachine. Slide 64 defines Meno.

## 020. Qubit as an opaque reference

Qubit is a primitive type denoting an opaque handle to a quantum resource. The reference analogy is limited. Q# lacks the general C++ pointer and reference model. Two names may refer to a single resource. Passing or copying the handle cannot duplicate the state. Simulator diagnostics, discussed later, access information unavailable by reading a Qubit value. They correspond to no physical operation on the system.

**Sources**

- <https://learn.microsoft.com/en-us/azure/quantum/user-guide/language/typesystem/quantumdatatypes>

## 021. Scope and resource release

use ties resource lifetime to scope. The RAII analogy applies to lifetime and release. Before release, the program must restore $\lvert 0\rangle$. Leaving scope performs no implicit reset. Use Reset or, when the algorithm permits, coherently undo the preparation. Reset and uncomputation have different effects on quantum information. Treating Reset as a C++ destructor would obscure that distinction.

**Sources**

- <https://learn.microsoft.com/en-us/azure/quantum/user-guide/language/statements/quantummemorymanagement>

## 022. Measurement, reset, and return values

All three experiments start in one. M preserves the basis state selected by measurement. Reset prepares zero and returns Unit. MResetZ returns the outcome before restoration. The contract covers both the returned data and the state left for the caller.

## 023. Limits of the C++ analogy

Unit plays a role similar to void but admits the value () and permits effects on qubits. A classical read can leave data unchanged. Quantum measurement can alter the state. Copying a reference never duplicates that state. A classical branch based on a Result uses information already measured. Controlled acts without measuring the control, preserving coherence. A full Controlled example follows later.

**Sources**

- <https://learn.microsoft.com/en-us/azure/quantum/user-guide/language/typesystem/>
- <https://learn.microsoft.com/en-us/azure/quantum/user-guide/language/expressions/functorapplication>

## 024. State and measurement

The sphere recalls the geometric representation of a qubit state. The curves and highlighted direction suggest the relation between state and measurement without depicting a physical trajectory.

## 025. The computational basis

Zero and one identify the computational or Z basis vectors. In the diagram, 0 and 1 label outcomes. The program represents them by Zero and One of type Result, as in the first example.

## 026. Amplitudes and measurement probabilities

Alpha and beta are normalized complex coefficients. For real values, squared magnitude equals the ordinary square. The example covers only some states. Signs and phases carry further information that can affect later transformations without appearing directly in Z probabilities.

## 027. Z measurement and the classical record

M measures in Z without resetting. Repeating M immediately on the same qubit without intervening gates gives the same result. MResetZ adds a reset to zero while preserving the original Result. This ket describes an isolated qubit. With entanglement we must interpret measurement on the joint register.

## 028. The X gate

By linearity, the action of X on the two basis vectors determines the exchange of coefficients in any state. X returns Unit and changes the quantum state. Time runs left to right in circuit diagrams. Each single wire identifies one qubit.

## 029. Preparing the one state

`esempi/E03_Preparare_uno.qs`

use guarantees the preparation precondition. Certainty refers to the state before MResetZ resets the qubit. Calling Main again reallocates and prepares the resource from scratch.

## 030. Hadamard and superposition

Equal probabilities assume a zero input and a Z measurement. The effect of H depends on the input. The same gate takes plus to zero. The chart shows theoretical probabilities.

## 031. Hadamard as a linear transformation

The ordered basis is $\lvert 0\rangle,\lvert 1\rangle$. The columns are $H\lvert 0\rangle$ and $H\lvert 1\rangle$. For a qubit in $\alpha\lvert 0\rangle+\beta\lvert 1\rangle$ the result is $\alpha H\lvert 0\rangle+\beta H\lvert 1\rangle$. Coefficients may be complex. The matrix models the physical transformation. The Qubit type remains an opaque handle. Orthonormal columns ensure that H preserves the norm.

## 032. A single measurement

`esempi/E04_Un_esito.qs`

One shot calls Main from allocation through preparation, measurement, and release. The result shown is one possible outcome. To estimate probabilities repeat the preparation. Measuring the collapsed qubit again would be a different experiment.

## 033. Probabilities and observed frequencies

The 64 shots with seed 23 reproduce this sample. The expected count of 32 per outcome can differ from actual counts. More shots reduce typical frequency fluctuations without guaranteeing monotonic convergence to the theoretical value. Repeated measurements without fresh preparation constitute another experiment.

## 034. Repeating an experiment in Q#

`esempi/L04_Conteggi_in_QSharp.qs`

We measure 64 independent preparations. Divide the second count by 64 to obtain the observed frequency of One. If you change the trial count, also update the total in the return statement. The reference sample comes from one simulator run with seed 23. Other samples may differ.

## 035. A sample of 64 preparations

`esempi/L04_Conteggi_in_QSharp.qs`

We measure 64 independent preparations. Divide the second count by 64 to obtain the observed frequency of One. If you change the trial count, also update the total in the return statement. The reference sample comes from one simulator run with seed 23. Other samples may differ.

## 036. Two consecutive measurements of one qubit

`esempi/L05_Due_misure_consecutive.qs`

Randomness of the first measurement does not make subsequent readings independent. Without intervening transformations, another measurement in the same basis yields the first result. Each trial of the counting loop must include state preparation.

## 037. Interference

The waves suggest how amplitudes combine. The following pages calculate contributions and probabilities explicitly.

## 038. Composing two Hadamard gates

The first H prepares a coherent state without randomly choosing zero or one. The second H acts linearly on both components. Track coefficients with their signs and phases until measurement.

## 039. Interference between amplitudes

H on zero yields two positive coefficients. H on one yields a positive coefficient for zero and a negative one for one. Multiplying by the initial amplitudes, both one over the square root of two, gives contributions of plus or minus one half. Add them before taking the squared magnitude. The amplitude for one vanishes.

## 040. Two consecutive Hadamard gates

`esempi/E05_Due_Hadamard.qs`

The identity $H^2=I$ holds for every input. Here the input is zero and MResetZ acts only after both gates. Measuring between them would change the computation and invalidate the simplification.

## 041. A reset between Hadamard gates

`esempi/E06_Ripristino_intermedio.qs`

The full transformation differs from $H^2$. Reset maps every input to zero and discards the amplitudes needed for coherent cancellation.

## 042. Relative phase and measurement basis

Changing the sign of one component introduces a relative phase. Multiplying the entire ket by a common global phase leaves all measurement probabilities unchanged.

## 043. The Z gate and relative phase

The chart shows signed real amplitudes. Z maps plus to minus. Equal magnitudes make the two states indistinguishable by a Z measurement. A subsequent H reveals the relative phase difference.

## 044. Relative phase in the final measurement

`esempi/E07_Fase_e_interferenza.qs`

H, Z, H is equivalent to X on any state. This program tests only zero. The state progresses from zero through plus and minus to one, with no intermediate measurements. The relative phase introduced by Z determines the result.

## 045. Distinguishing plus and minus in the X basis

`esempi/L07_Piu_e_meno_in_base_X.qs`

The two H gates play different roles. The first prepares the state and the second selects the readout basis. With negativo=true, X followed by H produces minus. Omitting the second H makes each Z basis experiment random.

## 046. Parameterized rotations with Ry

The formula and plot assume a zero input. Ry gives real coefficients depending on the half angle. The probability of One is the squared sine of the half angle, using radians. For another input we need to recompute the evolution because the curve depends on the state.

## 047. A rotation through π/3

`esempi/E08_Rotazione.qs`

PI belongs to Std.Math. Computing theta leaves quantum resources unchanged. Ry takes a classical parameter and a qubit reference. At pi over three the amplitude of one is one half, so its probability is one quarter.

## 048. Comparing three rotation angles

`esempi/L06_Scansione_di_rotazioni.qs`

Starting from zero, Ry(theta) produces One with probability $\sin^2(\theta/2)$. The scan compares the two deterministic endpoints with the intermediate case. Terminal values depend on sampling only at k=1. The final () is the Unit result from Main.

## 049. Rotation and observed frequencies

`esempi/L06_Scansione_di_rotazioni.qs`

Starting from zero, Ry(theta) produces One with probability $\sin^2(\theta/2)$. The scan compares the two deterministic endpoints with the intermediate case. Terminal values depend on sampling only at k=1. The final () is the Unit result from Main.

## 050. Comparing five circuits

Each row starts in zero and ends with a Z measurement. In the second row, consecutive H gates cancel coherently. In the third row Reset replaces the intermediate state with zero. The last H then prepares $\lvert +\rangle$ instead of undoing the first H. The table gives theoretical probabilities before finite sampling.

## 051. The order of X and H

From zero, X then H produces minus. H then X produces plus because X leaves plus unchanged. Either preparation gives 0 and 1 with equal probabilities in Z. The final H changes basis to distinguish them. One and Zero are certain in the ideal model. HX and XH are different operators. Reordering the calls changes the procedure’s contract.

## 052. Two orders and two X basis outcomes

`esempi/L08_Ordine_delle_porte.qs`

XH and HX denote different operators. In matrix notation the rightmost transformation acts first. The program writes calls in time order to avoid ambiguity. H before measurement makes the test sensitive to relative phase.

## 053. An operation’s contract

The declaration shown is a signature. The circuit applies X then H, with the rightmost matrix acting first. Meno prepares minus given zero. For general inputs it applies the same sequence without guaranteeing that postcondition. Types, input preconditions, transformation, and final conditions are distinct parts of the contract. Returning Unit permits changes to the resource. Slide 64 gives the complete implementation.

## 054. Registers and correlations

The interwoven lines suggest a joint description that cannot be reduced to individual qubits. They imply neither a material connection between particles nor instantaneous communication.

## 055. Registers and qubit order

Our explicit ket convention places qs[0] on the left and qs[1] on the right. Indices alone do not impose an order. The result array follows the same order. Check display conventions before comparing outputs from different tools.

## 056. Preparing a register from classical bits

`esempi/L09_Registro_da_bit.qs`

The logical string follows qs[0], qs[1], qs[2]. The deliberate choice of a nonpalindromic 110 exposes reversed order. Ordering by numerical weight would require an additional convention that we can omit here.

## 057. Two independent qubits

`esempi/E09_Due_qubit.qs`

Local gates prepare the product of two plus states. Each of the four amplitudes is one half. Joint probabilities factor into individual qubit probabilities. The outcomes of the two MResetZ calls are statistically independent here.

## 058. CNOT control and target

CNOT can generate entanglement for some inputs. On the four basis states it follows the table. On a superposition it preserves phase relationships.

## 059. Preparing a Bell state

After H on the first qubit and CNOT, only $\lvert 00\rangle$ and $\lvert 11\rangle$ remain with equal amplitudes. This pure state cannot factor into individual states. Each local outcome is random, while the joint distribution guarantees agreement in Z.

## 060. Local measurements on a Bell state

`esempi/E10_Stato_di_Bell.qs`

The first measurement conditions the state of the other qubit. Resetting the measured qubit changes neither the recorded classical result nor the prediction for the second measurement.

## 061. Joint probabilities and correlations

Uniform marginals leave the joint distribution undetermined. Perfect correlation in Z alone cannot prove entanglement because a classical mixture of zero-zero and one-one gives the same grid. Slide 78 uses X statistics to distinguish the preparations.

## 062. Counting matching Bell outcomes

`esempi/L10_Conteggio_delle_correlazioni.qs`

This test checks Z correlation. It cannot alone distinguish the Bell state from a classical mixture of 00 and 11. We also need another measurement basis, as the coherent control section shows. The sample agrees with the ideal prediction while individual outcomes remain random.

## 063. Composite operations

The mirrored surfaces suggest the relationship between a unitary sequence and its inverse. The chapter makes this symmetry a precise rule of composition.

## 064. Defining an operation in a program

`esempi/E11_Operazione_propria.qs`

The zero precondition belongs to the preparation contract. The Qubit type leaves it implicit. Passing q neither copies the state nor allocates another qubit.

## 065. The type of an operation

Without call parentheses, Meno denotes a callable of type Qubit => Unit in the declaration so far. Meno(q) executes the body and yields (), the only Unit value. Passing the reference preserves a single state. Distinguishing the callable from its result lets us pass an operation to another procedure. This resembles a classical callback. Q# also distinguishes function from operation in the signature.

**Sources**

- <https://learn.microsoft.com/en-us/azure/quantum/user-guide/language/typesystem/operationsandfunctions>

## 066. Inverting a unitary sequence

The adjoint of a unitary operator equals its inverse. For A followed by B, first apply the inverse of B, then the inverse of A. This identity holds for any input. Reset maps different inputs to zero and prevents their reconstruction.

## 067. Adjoint and inverse rotation

`esempi/E12_Inversa.qs`

Adjoint is a language functor requiring the Adj characteristic. It cannot invert measurement or reset. User definitions must declare support and supply the specialization or allow generation where possible.

## 068. Controlled and coherent control

Controlled requires Ctl and adds an array of controls to the original arguments. With multiple controls it acts on the component in which all controls are one.

## 069. CNOT and Controlled X

`esempi/E13_Controllo_quantistico.qs`

The first argument of Controlled X is an array containing the sole control. The original X argument qs[1] remains the target. No measurement governs the gate. Equivalence with CNOT holds for the coherent transformation as well as for the observed distribution.

## 070. The Adj and Ctl characteristics

From here on Meno declares is Adj + Ctl. Both X and H support the functors, allowing automatic generation for this sequence. An annotation alone cannot make arbitrary code reversible. The compiler checks whether it can generate the requested specializations. Adj provides the adjoint variant and Ctl the controlled one. The complete type is Qubit => Unit is Adj + Ctl. The plus sign combines the characteristics.

**Sources**

- <https://learn.microsoft.com/en-us/azure/quantum/user-guide/language/typesystem/operationsandfunctions>
- <https://learn.microsoft.com/en-us/azure/quantum/user-guide/language/expressions/functorapplication>

## 071. Applying Adjoint to Meno

`esempi/E14_Inversa_di_Meno.qs`

Meno applies X then H, giving HX. Its adjoint XH applies H then X in time order. The composition (XH)(HX) is the identity for every input, including the zero state allocated here. The final measurement tests the prediction for this input. Operator composition establishes the general identity. MResetZ prepares the qubit for release.

**Sources**

- <https://learn.microsoft.com/en-us/azure/quantum/user-guide/language/expressions/functorapplication>

## 072. The controlled variant of Meno

`esempi/E15_Controllo_di_Meno.qs`

The first qubit starts in one, so controlled Meno acts on the zero target. The target becomes minus and H maps it to one. Both measurements with reset give [One, One] with certainty in the ideal model. A basis control isolates the call contract here. Controlled leaves the control unmeasured and also works on superpositions. Its first argument is a control array and its second is the original argument of Meno.

**Sources**

- <https://learn.microsoft.com/en-us/azure/quantum/user-guide/language/expressions/functorapplication>

## 073. Controlled with two controls

`esempi/L12_Due_controlli.qs`

With two controls, Controlled X implements a Toffoli gate. The four basis preparations test its reversible classical action. Linearity extends the action to superpositions. Main calls Prova for each Boolean pair. The listing shows Prova and the next page compares all four preparations.

## 074. Four control preparations

`esempi/L12_Due_controlli.qs`

With two controls, Controlled X implements Toffoli. Four basis inputs check its reversible classical action, and linearity extends it to superpositions. Main calls Prova for each Boolean pair. The terminal shows all four calls. Only true, true produces One.

## 075. An operation as an argument

`esempi/E16_Operazione_come_argomento.qs`

Parameter op has type Qubit => Unit. It accepts a qubit reference and returns Unit. Main passes X because X(q) would supply the result of a call. DueVolte has no prior knowledge of the operation. Here $X^2=I$, whereas arbitrary operations need not cancel in pairs. Simply calling op requires neither Adj nor Ctl. This resembles a C++ callback. The Q# signature specifies that the value is an operation.

**Sources**

- <https://learn.microsoft.com/en-us/azure/quantum/user-guide/language/typesystem/operationsandfunctions>

## 076. A parameterized inverse test

`esempi/L11_Contratto_con_Adjoint.qs`

An equivalent classical test could take a callback. In Q# the type also specifies adjoint availability. The program checks two operations on plus. The general contract follows from $U^\dagger U=I$. Testing one input alone cannot cover all states.

## 077. Bell state and classical mixture

The mixture assigns probability 1/2 to each of $\lvert 00\rangle$ and $\lvert 11\rangle$ with no coherence. Simply adding the kets would describe a different preparation. Both give only 00 and 11 in Z with probability 1/2 each. Apply H to both qubits before measuring Z. Bell outcomes still agree and the mixture gives all four pairs with probability 1/4 each. Aggregate all trials without selecting an intermediate outcome.

## 078. Coherent control and intermediate measurement

Here H followed by a Z measurement implements an X measurement. For the branch with an intermediate measurement we include all outcomes without postselection on the Result.

## 079. Correction conditioned on the outcome

`esempi/E17_Misura_e_correzione.qs`

M leaves the selected basis state. The comparison r == One yields the Bool controlling if. Only the One branch needs X. Correction brings both branches to zero without reconstructing the earlier coherence. The first outcome is random and the last deterministic.

## 080. An ancillary qubit

CNOT maps $\lvert x,0\rangle$ to $\lvert x,x\rangle$ on basis vectors. By linearity it takes $\lvert +0\rangle$ to a Bell state. Only the basis bit value can be copied this way. An arbitrary quantum state cannot. The entangled joint state cannot be expressed as a product of the individual states.

## 081. A phase on the joint register

Z on the second qubit leaves $\lvert 00\rangle$ unchanged and multiplies $\lvert 11\rangle$ by -1. The qubits are still entangled. We cannot assign the data qubit an individual minus ket before the last CNOT. Keep the joint description until the state factors again.

## 082. Restoring the ancilla coherently

CNOT is its own inverse. The second application maps 00 to 00 and 11 to 10. The result factors into a minus data qubit and a zero ancilla. Replacing the second CNOT with reset would destroy useful data coherence. Reset after separation would leave the already zero ancilla unchanged. Check restoration before applying Reset.

## 083. The circuit for within and apply

The sequence is CNOT in within, Z in apply, then inverse CNOT. Before the inverse, the ancilla is still entangled with the data, so Reset would destroy data coherence. After the inverse the ancilla is separate and in zero. Reset at that point has no effect. Prove restoration for the full computation. The presence of within/apply alone gives no such guarantee.

## 084. Computing and uncomputing with within and apply

`esempi/E18_Calcolo_e_inversione.qs`

The time order is U, V, inverse U. The operator product acting on the ket is $U^\dagger VU$. The register exits in minus-zero. The following H on the data produces one-zero. The within block must support inversion. The construct performs no automatic reset.

## 085. The same sequence gate by gate

`esempi/E19_Previsione_finale.qs`

Compare the language construct with its gate expansion. Slide 86 gives the solution including the version without Z.

## 086. Derivation with and without Z

Z on the ancilla changes the sign of the one-one component. The inverse CNOT produces a product of minus and zero. H on the data then gives one-zero. Without Z the two consecutive CNOT gates cancel, followed by the remaining two H gates on the first qubit. The result is zero-zero. This derivation concerns the state before final measurement.

## 087. Diagnostics and verification

The lens suggests inspection of the computation and verification of expected properties. Access to the simulator state differs from physical measurement.

## 088. Inspecting the simulated state with DumpMachine

`esempi/E20_Ispezione_dello_stato.qs`

DumpMachine produces the amplitude table as diagnostic output. Main returns the Unit value (). Diagnostics access the simulator’s internal state without a physical measurement. DumpMachine is a function with a visible terminal effect. The function category therefore allows some observable effects.

## 089. Checking with CheckZero before reset

`esempi/E21_Verifica_dello_stato.qs`

CheckZero returns Bool through diagnostic access to the simulator’s internal state. A measurement would produce Result. Check before Reset because forcing a postcondition before testing it cannot establish that the earlier transformation was correct.

## 090. Functions cannot call operations

`errori/F01_Chiamata_vietata.qs` · `esempi/E22_Chiamata_corretta.qs`

The compiler reports Qdk.Qsc.CallableLimits.OpCall because X appears in a function. A Qubit parameter gives no permission to call operations. The right program changes only the category of Inverti. Main can then call it and restore the qubit. Only the successful run displays the Unit value (). The left terminal excerpts QDK 1.33.1 diagnostics without source locations.

## 091. Releasing a qubit still in one

`errori/F02_Rilascio_non_valido.qs` · `esempi/E23_Rilascio_corretto.qs`

The first program passes static checks. The runtime fails when releasing a qubit still in one. The full diagnostic is Qdk.Qsc.Eval.ReleasedQubitNotZero. The corrected program applies Reset before leaving scope. This isolated example need not preserve coherence or correlations. During an algorithm, choose reset or uncomputation according to the computation contract. The panels show an excerpt of the actual error and the corrected return value.

## 092. How reset can hide an error

`esempi/E24_Test_prima_del_reset.qs`

The program returns two Bool values. The test requires the qubit to be zero before cleanup. X violates this condition. CheckZero detects it before reset. The second test passes because Reset prepared the required state. For testing the transformation, prima gives the relevant result. Reset enables release. Removing X corrects the computation and makes both values true. The pair separates the two interpretations.

## 093. A phase-sensitive test

`esempi/E25_Test_della_fase.qs`

H applied to zero should prepare plus. The deliberate extra Z produces minus. Either state gives probability one half for each Z outcome. To distinguish them, apply H, the inverse of the expected preparation, and check for zero on the simulator. The false Bool reveals the phase defect. Remove Z to fix it. This verifies a particular preparation. Proving equality of operations would require covering all inputs.

## 094. The effect of an intermediate measurement

`esempi/E26_Misura_intermedia.qs`

The error allows compilation and release but changes the output distribution relative to two successive H gates. The first measurement selects zero or one and the second H gives equal Z probabilities in either case. Ignoring r cannot restore lost coherence. Remove the entire let r = M(q) statement and measure only at the end. With seed 23 the sample contains 31 Zero and 33 One outcomes in 64 runs.

## 095. Verifying the program

We write the data qubit before the ancilla regardless of little-endian display conventions. Before measurement the state is $\lvert 10\rangle$. The logical result is [One, Zero]. After MResetZ or Reset the state is $\lvert 00\rangle$. Check preconditions, qubit order, ancilla states before release, and expected distributions separately. A check only after reset cannot prove successful uncomputation. A computational basis histogram alone cannot certify phases. One run cannot verify a probabilistic property and one input cannot establish an operator identity. DumpMachine and CheckZero examine simulated states. They provide no physical state readout and cannot replace circuit derivation.

**Sources**

- <https://learn.microsoft.com/en-us/azure/quantum/user-guide/language/typesystem/operationsandfunctions>
- <https://learn.microsoft.com/en-us/azure/quantum/user-guide/language/statements/quantummemorymanagement>
- <https://learn.microsoft.com/en-us/azure/quantum/testing-debugging>

## 096. A precondition before computation

`esempi/L13_Precondizioni_classiche.qs`

Length and parameter checks are classical. A precondition prevents interpreting data outside the contract. Remove an element from the second array in Main to test the error branch. The program should fail before entering the loop. The function will help express Simon’s constraints.

## 097. Testing zero, one, and plus

`esempi/L14_Test_su_piu_ingressi.qs`

CheckZero is for simulator diagnostics. The program separates preparation, transformation under test, inverse preparation, and final check. Removing one Z turns plus into minus. The readout H then yields one. Zero and one miss this error because a global phase leaves the physical state unchanged.

**Sources**

- <https://learn.microsoft.com/en-us/azure/quantum/testing-debugging>

## 098. Test results after a program change

`esempi/L14_Test_su_piu_ingressi.qs`

CheckZero is for simulator diagnostics. The program separates preparation, transformation under test, inverse preparation, and final check. Removing one Z turns plus into minus. The readout H then yields one. Zero and one miss this error because a global phase leaves the physical state unchanged.

**Sources**

- <https://learn.microsoft.com/en-us/azure/quantum/testing-debugging>

## 099. Reversible oracles

The lines connect two arrays of points through a permutation. Each input has a distinct output. The pattern suggests reversibility without specifying a circuit.

## 100. The oracle query model

A query advantage alone does not establish a time advantage on a device. Include construction, compilation, and oracle cost. Classical simulation time measures neither query count nor execution time on quantum hardware.

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/introduction>

## 101. The contract of a reversible oracle

XOR denotes addition modulo two. Preserving the input makes the full map invertible.

**Sources**

- <https://learn.microsoft.com/en-us/azure/quantum/concepts-oracles>

## 102. Four inputs and four checks

`esempi/D01_Contratto_oracolo.qs`

For f(x)=x the reversible contract is $U_f\lvert x,y\rangle=\lvert x,y\oplus x\rangle$. Testing only y=0 would miss half the table. The four tests check basis action. Measurements alone cannot exclude spurious relative phases. The CNOT definition also establishes coherent behavior.

**Sources**

- <https://learn.microsoft.com/en-us/azure/quantum/concepts-oracles>

## 103. Testing y = 1 as well

`esempi/D01_Contratto_oracolo.qs`

For f(x)=x the reversible contract is $U_f\lvert x,y\rangle=\lvert x,y\oplus x\rangle$. Testing only y=0 would miss half the table. The four tests check basis action. Measurements alone cannot exclude spurious relative phases. The CNOT definition also establishes coherent behavior.

**Sources**

- <https://learn.microsoft.com/en-us/azure/quantum/concepts-oracles>

## 104. Computing parity in the ancilla

`esempi/D02_Ancilla_e_fase.qs`

For each basis input, within changes ancilla a from zero to x[0] XOR x[1]. Z imprints the sign $(-1)^{x_0\oplus x_1}$. Uncomputing preserves the phase from apply and returns a to zero. The sign factors into $(-1)^{x_0}$ times $(-1)^{x_1}$, so plus-plus becomes minus-minus. The last two H gates give one-one. Measurement returns [One, One, Zero]. This extends the one-bit example and anticipates Bernstein–Vazirani parity. Computing parity temporarily correlates registers without copying an arbitrary quantum state. The work ancilla here starts in zero. Deutsch uses a minus target that remains separable after the oracle.

**Sources**

- <https://learn.microsoft.com/en-us/azure/quantum/concepts-oracles>

## 105. Deutsch

The two sets of curves suggest contributions with equal or opposite signs. They introduce the distinction between constant and balanced functions developed in the next pages.

## 106. The promise defines the problem

The promise is a precondition. Neither simulator nor compiler checks it. Two-bit AND is neither constant nor balanced. The Deutsch–Jozsa comparison illustrates why the outcome outside the promise cannot justify classification. The Q# discussion includes AND and its program runs Costante and Parita. The Qiskit lab also runs AND.

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-algorithm>
- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-jozsa-algorithm>

## 107. Deutsch’s problem

With one input bit, every possible Boolean function belongs to one of the two classes. No extra promise is needed.

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-jozsa-algorithm>

## 108. The oracle answer becomes a phase

Since $X\lvert -\rangle=-\lvert -\rangle$, f(x) sets the sign of each branch. A common phase is global and leaves statistics unchanged. The relative sign matters.

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-jozsa-algorithm>

## 109. Four implementations of the oracle

`esempi/D03_Deutsch_quattro_funzioni.qs`

There are two constant and two balanced one-bit Boolean functions. The result gives f(0) XOR f(1) without the entire truth table. In the query model Deutsch needs one call to $U_f$ compared with two classical evaluations for a certain deterministic answer. Oracle construction and synthesis have separate costs. Explicit oracles in the file are test cases. The solver has no access to their internals.

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-jozsa-algorithm>

## 110. The Deutsch solver in Q#

`esempi/D03_Deutsch_quattro_funzioni.qs`

There are two constant and two balanced one-bit Boolean functions. The result gives f(0) XOR f(1) without the entire truth table. In the query model Deutsch needs one call to $U_f$ compared with two classical evaluations for a certain deterministic answer. Oracle construction and synthesis have separate costs. Explicit oracles in the file are test cases. The solver has no access to their internals.

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-jozsa-algorithm>

## 111. Applying the solver to all four oracles

`esempi/D03_Deutsch_quattro_funzioni.qs`

There are two constant and two balanced one-bit Boolean functions. The result gives f(0) XOR f(1) without the entire truth table. In the query model Deutsch needs one call to $U_f$ compared with two classical evaluations for a certain deterministic answer. Oracle construction and synthesis have separate costs. Explicit oracles in the file are test cases. The solver has no access to their internals.

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-jozsa-algorithm>

## 112. A plus target for f(x) = x

`esempi/D04_Deutsch_bersaglio_errato.qs`

We have $X\lvert -\rangle=-\lvert -\rangle$ and $X\lvert +\rangle=\lvert +\rangle$. With a plus target the oracle introduces no sign depending on x. The two H gates on the input cancel and give Zero. The code compiles and releases qubits correctly. An error in state preparation prevents it from solving the problem.

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-jozsa-algorithm>

## 113. A logic error the compiler accepts

`esempi/D04_Deutsch_bersaglio_errato.qs`

We have $X\lvert -\rangle=-\lvert -\rangle$ and $X\lvert +\rangle=\lvert +\rangle$. With a plus target the oracle introduces no sign depending on x. The two H gates on the input cancel and give Zero. The code compiles and releases qubits correctly. An error in state preparation prevents it from solving the problem.

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-jozsa-algorithm>

## 114. Deutsch–Jozsa and the promise

The probability of the all-zero string is the square of the mean sign. It equals one for a constant function and zero for a balanced function. The promise belongs to the mathematical contract.

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-jozsa-algorithm>

## 115. Two input qubits and one query

`esempi/D05_Deutsch_Jozsa_due_bit.qs`

The file specializes to two inputs. It cannot classify arbitrary functions. AND on the four inputs is neither constant nor balanced. It can yield zero despite being nonconstant. Two-bit parity gives [One, One] deterministically. Other balanced functions may produce other strings. Under the promise we need only distinguish the all-zero string from all others.

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-jozsa-algorithm>

## 116. Classification after measurement

`esempi/D05_Deutsch_Jozsa_due_bit.qs`

The file specializes to two inputs. It cannot classify arbitrary functions. AND on the four inputs is neither constant nor balanced. It can yield zero despite being nonconstant. Two-bit parity gives [One, One] deterministically. Other balanced functions may produce other strings. Under the promise we need only distinguish the all-zero string from all others.

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-jozsa-algorithm>

## 117. Bernstein–Vazirani

The geometric grid alternates two colors according to index parity. A gold path suggests the recovered information. This symbolic figure depicts no computational trajectory.

## 118. The Bernstein–Vazirani problem

The promise requires linearity over GF(2). String s specifies parity coefficients. A classical procedure can query vectors with a single set bit separately. The quantum algorithm recovers all coefficients with one query.

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-jozsa-algorithm>

## 119. Parity of selected bits

`esempi/B01_Parita_classica.qs`

This classical exercise specifies $f_s(x)=x\cdot s$ modulo 2 before circuit construction. The bitwise Int operators yield the desired results on zeros and ones. The C++ counterparts are & and ^. Use the table as a reference for later tests.

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-jozsa-algorithm>

## 120. An oracle for the string 101

`esempi/B02_Oracolo_101.qs`

The circuit implements $U_f\lvert x,y\rangle=\lvert x,y\oplus f(x)\rangle$ with f(x) = x[0] XOR x[2]. This CNOT composition supports Adj + Ctl. A basis input makes each gate’s effect easy to read. The full Bernstein–Vazirani algorithm follows later.

## 121. Testing the oracle contract on 16 inputs

`esempi/B03_Contratto_oracolo.qs`

The test harness checks the classical transformation table for both initial y values. Basis tests with final measurements can miss phases. Knowledge of the CNOT gates also establishes the exact unitary implementation here. Interference tests in the solver complete the functional checks.

## 122. Phases encode the secret bits

For linear parity the sign $(-1)^{s\cdot x}$ factors over individual bits. Each input qubit becomes plus if $s_i=0$ and minus if $s_i=1$. The second H maps these states to zero and one, respectively. The promise on the function type is essential.

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-jozsa-algorithm>

## 123. The solver takes a length and an oracle

`esempi/B04_Ricavare_101.qs`

For linear parity the sign $(-1)^{s\cdot x}$ factors over individual bits. Each input qubit becomes plus if $s_i=0$ and minus if $s_i=1$. The second H maps these states to zero and one, respectively. The promise on the function type is essential.

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-jozsa-algorithm>

## 124. One solver for eight secrets

`esempi/B05_Famiglia_di_oracoli.qs`

The file tests all eight three-bit strings including 000. Output always follows s[0], s[1], s[2] order. The solver uses one quantum query per instance. An exact deterministic classical algorithm needs n queries in the worst case. This comparison concerns oracle access. It cannot establish constant time for building and simulating the circuit.

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-jozsa-algorithm>

## 125. Eight instances and eight exact recoveries

`esempi/B05_Famiglia_di_oracoli.qs`

The file tests all eight three-bit strings including 000. Output always follows s[0], s[1], s[2] order. The solver uses one quantum query per instance. An exact deterministic classical algorithm needs n queries in the worst case. This comparison concerns oracle access. It cannot establish constant time for building and simulating the circuit.

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-jozsa-algorithm>

## 126. Simon

Pairs of points share a displacement and a grid suggests the constraint subspace. The illustration evokes XOR symmetry. Euclidean displacement and bitwise XOR remain different operations.

## 127. Classical work after measurement

We assume a nonzero period. We need n−1 independent constraints. The number of samples is random and a finite limit cannot guarantee that we reach the required rank.

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/simon-algorithm>

## 128. The promise in Simon’s problem

The exercise assumes a nonzero period s and exactly the collisions between x and x XOR s.

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/simon-algorithm>

## 129. The dot product over GF(2)

`esempi/S01_Algebra_binaria.qs`

The functions process classical values. XOR gives addition in GF(2) and AND gives componentwise multiplication. Parita completes the dot product. Read each vector in bit order 0, 1, 2.

**Sources**

- <https://learn.microsoft.com/en-us/azure/quantum/user-guide/language/statements/variabledeclarationsandreassignments>

## 130. Addition and dot products of binary vectors

`esempi/S01_Algebra_binaria.qs`

The functions process classical values. XOR gives addition in GF(2) and AND gives componentwise multiplication. Parita completes the dot product. Read each vector in bit order 0, 1, 2.

**Sources**

- <https://learn.microsoft.com/en-us/azure/quantum/user-guide/language/statements/variabledeclarationsandreassignments>

## 131. Row independence

We study algebra before sampling. Insertion maintains echelon form, which need not be reduced. Periodo solves the homogeneous system by back substitution. One free variable gives a unique nonzero solution. The exercise limits n to at most 30 to avoid Int encoding problems.

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/simon-algorithm>

## 132. Inserting a new pivot

`esempi/S02_Rango_e_periodo.qs`

We study algebra before sampling. Insertion maintains echelon form, which need not be reduced. Periodo solves the homogeneous system by back substitution. One free variable gives a unique nonzero solution. The exercise limits n to at most 30 to avoid Int encoding problems.

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/simon-algorithm>

## 133. Recovering the period

We study algebra before sampling. Insertion maintains echelon form, which need not be reduced. Periodo solves the homogeneous system by back substitution. One free variable gives a unique nonzero solution. The exercise limits n to at most 30 to avoid Int encoding problems.

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/simon-algorithm>

## 134. The four oracle pairs

For this f, two inputs have the same image exactly when equal or separated by 101 under XOR. The unitary circuit preserves x even though f is noninjective. The test harness checks the table. The solver receives neither the table nor the period.

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/simon-algorithm>

## 135. The oracle in three CNOT gates

`esempi/S03_Tabella_oracolo_Simon.qs`

For this f, two inputs have the same image exactly when equal or separated by 101 under XOR. The unitary circuit preserves x even though f is noninjective. The test harness checks the table. The solver receives neither the table nor the period.

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/simon-algorithm>

## 136. The sampling circuit

For this oracle the ideal simulator can produce 000, 010, 101, or 111, each with probability one quarter. Sample 000 is valid and adds no constraint. The diagram uses x0,x1,x2 order.

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/simon-algorithm>

## 137. The Q# sampler

`esempi/S04_Un_campione_di_Simon.qs`

For this oracle the ideal simulator can produce 000, 010, 101, or 111, each with probability one quarter. Sample 000 is valid and adds no constraint. The diagram uses x0,x1,x2 order.

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/simon-algorithm>

## 138. Interference and orthogonality with y·s = 0

For this oracle the ideal simulator can produce 000, 010, 101, or 111, each with probability one quarter. Sample 000 is valid and adds no constraint. The diagram uses x0,x1,x2 order.

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/simon-algorithm>

## 139. Collecting independent constraints

`esempi/S05_Simon_completo.qs`

This is a complete standalone program. Its three-bit test oracle can be replaced. Risolvi accepts any oracle with the same signature under the explicit nonzero-period promise. The general problem allowing s=0 needs a different stopping rule from rank n-1. Gaussian elimination and printing use only classical data. The trace comes from a simulator run with seed 5.

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/simon-algorithm>

## 140. A full trace of Simon’s algorithm

`esempi/S05_Simon_completo.qs`

This is a complete standalone program. Its three-bit test oracle can be replaced. Risolvi accepts any oracle with the same signature under the explicit nonzero-period promise. The general problem allowing s=0 needs a different stopping rule from rank n-1. Gaussian elimination and printing use only classical data. The trace comes from a simulator run with seed 5.

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/simon-algorithm>

## 141. Handling insufficient constraints

`esempi/S06_Simon_senza_vincoli.qs`

This test checks the failure contract. The program must distinguish valid answers from insufficient data. At n=3 even one attempt is always insufficient because one row increases rank by at most one. The original internal validation tested 40 random seeds with a 16-attempt limit. It checked the period only when the flag indicated success. These checks are separate from teaching file S06.

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/simon-algorithm>

## 142. Validity and the stopping rule

This test checks the failure contract. The program must distinguish valid answers from insufficient data. At n=3 even one attempt is always insufficient because one row increases rank by at most one. The original internal validation tested 40 random seeds with a 16-attempt limit. It checked the period only when the flag indicated success. These checks are separate from teaching file S06.

**Sources**

- <https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/simon-algorithm>
