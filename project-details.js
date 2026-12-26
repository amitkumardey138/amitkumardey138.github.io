/* Full write-ups for each project page.
   Written from the original lab and project reports, so a reader can understand
   the work and rebuild it. Shown by index.html above the picture gallery. */
var D = {};

/* ------------------------------------------------------------------ */
D.lightning = `
<h3 class="sec">Overview</h3>
<p>Lightning does not only make light and sound. Every strike also sends out a short burst of radio energy, from a few hertz up to several megahertz. This circuit listens for that burst with a small antenna and flashes an LED when it hears one. It can warn people nearby before a storm arrives overhead.</p>

<h3 class="sec">How it works</h3>
<div class="step"><span>1</span><div><b>Antenna and tuned circuit.</b> The antenna, a 10 pF capacitor and two inductors (1 mH and 10 mH) form a resonant "tank" tuned to about 300 kHz, a good frequency for picking up lightning energy.</div></div>
<div class="step"><span>2</span><div><b>Matching.</b> The two series inductors also act as a matching network. They feed the first transistor with a lower-impedance copy of the antenna signal. A 270 kΩ resistor lowers the Q of the tank so it does not start oscillating by itself.</div></div>
<div class="step"><span>3</span><div><b>Amplifier.</b> The first transistor (T1, PN2222) amplifies the 300 kHz bursts.</div></div>
<div class="step"><span>4</span><div><b>One-shot flasher.</b> A PNP (2N4403) and an NPN transistor form a monostable "flasher". When a burst pulls the PNP base below the voltage on the 10 µF capacitor (plus about 0.6 V), the PNP turns on, which turns on the NPN, which pushes the PNP on even harder. This regenerative action switches the circuit fully on at once and lights the LED.</div></div>
<div class="step"><span>5</span><div><b>Reset.</b> The circuit stays on until the 10 µF capacitor discharges, then switches off just as quickly. The capacitor recharges through a 1 kΩ resistor and a diode, ready for the next strike.</div></div>
<div class="step"><span>6</span><div><b>Power.</b> Two 3.7 V cells in series give about 7.4 V. A 7805 regulator turns this into a steady 5 V, and a 100 µF capacitor across the output keeps it stable.</div></div>

<h3 class="sec">Parts list</h3>
<table class="t"><tr><th>Part</th><th>Value / type</th></tr>
<tr><td>Transistors</td><td>PN2222 (NPN), 2N4403 (PNP)</td></tr>
<tr><td>Resistors</td><td>220 Ω, 1 kΩ, 3.9 kΩ, 10 kΩ, 270 kΩ, 1 MΩ</td></tr>
<tr><td>Capacitors</td><td>10 pF, 120 pF, 0.001 µF, 10 µF, 100 µF</td></tr>
<tr><td>Inductors</td><td>1 mH, 10 mH</td></tr>
<tr><td>Diode</td><td>1N914</td></tr>
<tr><td>Regulator</td><td>7805 (5 V)</td></tr>
<tr><td>Indicator</td><td>LED</td></tr>
<tr><td>Power</td><td>2 × 3.7 V battery with holder</td></tr>
<tr><td>Other</td><td>Wire antenna, breadboard, jumper wires</td></tr></table>

<h3 class="sec">Build it yourself</h3>
<ol class="build">
<li>Open the Proteus project (download below) and run the simulation to see how each stage behaves.</li>
<li>Build the power stage first: two cells in series, the 7805 regulator and the 100 µF capacitor. Check for 5 V with a multimeter.</li>
<li>Build the tuned antenna stage and the PN2222 amplifier.</li>
<li>Add the PNP/NPN flasher, the 10 µF timing capacitor and the LED.</li>
<li>Test indoors by switching a nearby light or motor on and off; the sparks make small radio bursts that should flash the LED.</li>
<li>For a permanent version, send the Gerber files (download below) to a PCB maker. The board is single-layer.</li>
</ol>

<h3 class="sec">Limits we found</h3>
<ul>
<li><b>False alarms:</b> other electrical noise (motors, switches) can also trigger it.</li>
<li><b>Range:</b> buildings, trees and strong interference reduce how far it can hear.</li>
<li><b>Power:</b> it listens all the time, so batteries drain if left on for days.</li>
</ul>
<p class="mu sm">Circuit based on the classic design at techlib.com (Lightning Detectors), studied and rebuilt for the EEE 222 course.</p>

<h3 class="sec">Downloads</h3>
<p class="row"><a class="btn o" href="files/lightning_detector_proteus.pdsprj?v=20261205" download>Proteus project</a><a class="btn o" href="files/lightning_detector_gerber.zip?v=20261205" download>PCB Gerber files (.zip)</a></p>
`;

/* ------------------------------------------------------------------ */
D.distance = `
<h3 class="sec">Overview</h3>
<p>A small device that measures how far away an object is and shows it on a screen. To save power, it only measures when you touch the touch pad, and a second touch turns it off again.</p>

<h3 class="sec">How it works</h3>
<div class="step"><span>1</span><div>The HC-SR04 sensor sends out a short burst of ultrasound (sound too high for people to hear).</div></div>
<div class="step"><span>2</span><div>The sound bounces off the object and comes back. The sensor raises its ECHO pin for as long as the sound was travelling.</div></div>
<div class="step"><span>3</span><div>The Arduino times that pulse and converts it to distance. Sound travels about 343 m/s, and it goes there and back, so:</div></div>
<div class="eq">distance (cm) = time (µs) × 0.0343 ÷ 2 &nbsp;≈&nbsp; time (µs) ÷ 58</div>
<div class="step"><span>4</span><div>The TTP223 touch sensor gives a HIGH signal when touched. The code only reacts to the moment it changes from LOW to HIGH (a "rising edge"), so one touch toggles the meter once instead of many times.</div></div>
<div class="step"><span>5</span><div>When ON, the distance is shown on a 16×2 LCD every 0.5 s. When OFF, the LCD shows "Touch to Start".</div></div>

<h3 class="sec">Parts list</h3>
<table class="t"><tr><th>Part</th><th>Why</th></tr>
<tr><td>Arduino Uno</td><td>Controls everything</td></tr>
<tr><td>HC-SR04 ultrasonic sensor</td><td>Measures distance (2–400 cm)</td></tr>
<tr><td>TTP223 capacitive touch sensor</td><td>On/off with a touch</td></tr>
<tr><td>16×2 LCD with I2C module</td><td>Shows the result using only 2 data wires</td></tr>
<tr><td>Breadboard and jumper wires</td><td>Connections</td></tr></table>

<h3 class="sec">Wiring</h3>
<table class="t"><tr><th>Module</th><th>Pin</th><th>Arduino pin</th></tr>
<tr><td rowspan="4">HC-SR04</td><td>VCC</td><td>5V</td></tr><tr><td>GND</td><td>GND</td></tr><tr><td>TRIG</td><td>D9</td></tr><tr><td>ECHO</td><td>D10</td></tr>
<tr><td rowspan="3">TTP223</td><td>VCC</td><td>5V</td></tr><tr><td>GND</td><td>GND</td></tr><tr><td>OUT</td><td>D2</td></tr>
<tr><td rowspan="4">I2C LCD</td><td>VCC</td><td>5V</td></tr><tr><td>GND</td><td>GND</td></tr><tr><td>SDA</td><td>A4</td></tr><tr><td>SCL</td><td>A5</td></tr></table>

<h3 class="sec">The key part of the code</h3>
<pre><code>bool currentTouch = digitalRead(TOUCH_PIN);
// react only when the pad goes from not-touched to touched
if (currentTouch == HIGH && lastTouchState == LOW) {
  isEnabled = !isEnabled;   // toggle on/off
  delay(100);               // debounce
}
lastTouchState = currentTouch;

if (isEnabled) {
  lastDistance = sonar.ping_cm();   // NewPing library does the timing
  lcd.setCursor(2, 0);
  lcd.print("Distance="); lcd.print(lastDistance); lcd.print("cm");
  delay(500);
}</code></pre>

<h3 class="sec">Build it yourself</h3>
<ol class="build">
<li>Install the Arduino IDE, then add the <b>NewPing</b> and <b>LiquidCrystal_I2C</b> libraries (Sketch → Include Library → Manage Libraries).</li>
<li>Wire the parts as in the table above.</li>
<li>Download the sketch below, open it and upload it to the Uno.</li>
<li>If the LCD stays blank, turn the small contrast screw on the I2C module. If it shows nothing at all, your module may use address 0x3F instead of 0x27; change it in the code.</li>
<li>Touch the pad and point the sensor at a wall. Check the reading with a measuring tape.</li>
</ol>

<h3 class="sec">Results</h3>
<table class="t"><tr><th>Test</th><th>Result</th></tr>
<tr><td>Short distance vs. 30 cm ruler</td><td>Matched the ruler</td></tr>
<tr><td>Longest reliable reading</td><td>About 360 cm (sensor's rated maximum is 400 cm)</td></tr>
<tr><td>Most stable range</td><td>2 – 300 cm</td></tr>
<tr><td>Touch response</td><td>Fast and reliable with the edge-detection and 100 ms debounce</td></tr></table>

<h3 class="sec">Limits and ideas to improve</h3>
<ul>
<li>Soft or angled surfaces (cloth, slanted walls) reflect the sound badly and give wrong readings.</li>
<li>Outdoors, wind and noise make readings less stable.</li>
<li>Ideas: a buzzer when something is too close, Bluetooth/Wi-Fi to send readings to a phone, or logging to an SD card.</li>
</ul>

<h3 class="sec">Downloads</h3>
<p class="row"><a class="btn o" href="files/distance_meter.ino?v=20261205" download>Arduino sketch (.ino)</a></p>
`;

/* ------------------------------------------------------------------ */
D.pcm = `
<h3 class="sec">Overview</h3>
<p>Pulse Code Modulation (PCM) is how an analog signal, like a voice, becomes a stream of bits, and how those bits become a signal again at the receiver. This project focused on the <b>decoder</b>: taking a bit stream and rebuilding the original sine wave. We checked it in three ways: theory, simulation (Simulink and Proteus) and real hardware.</p>

<h3 class="sec">The theory in four lines</h3>
<ul>
<li><b>Sampling:</b> to avoid distortion (aliasing), sample at least twice the highest signal frequency: f<sub>s</sub> ≥ 2f<sub>m</sub>.</li>
<li><b>Quantization:</b> an n-bit quantizer has L = 2<sup>n</sup> levels with step size Δ = (V<sub>max</sub> − V<sub>min</sub>) / (2<sup>n</sup> − 1).</li>
<li><b>Bit rate:</b> R<sub>b</sub> = n × f<sub>s</sub>.</li>
<li><b>Reconstruction:</b> a low-pass filter with cut-off f<sub>c</sub> ≈ f<sub>m</sub> ≤ f<sub>s</sub>/2 smooths the decoded "staircase" back into a smooth wave.</li>
</ul>

<h3 class="sec">Our design numbers</h3>
<table class="t"><tr><th>Parameter</th><th>Value</th></tr>
<tr><td>Input signal</td><td>Sine wave, 5 V peak, 50 Hz</td></tr>
<tr><td>Sampling frequency f<sub>s</sub></td><td>3000 Hz (60× the signal, well above Nyquist)</td></tr>
<tr><td>Bits per sample n</td><td>8 → 256 levels</td></tr>
<tr><td>Bit rate R<sub>b</sub></td><td>8 × 3000 = 24,000 bit/s</td></tr>
<tr><td>Bit duration T<sub>b</sub></td><td>1 / 24,000 ≈ 41.67 µs</td></tr></table>

<h3 class="sec">How the decoder works</h3>
<div class="step"><span>1</span><div><b>Bit-to-integer converter:</b> groups every 8 incoming bits into one codeword and turns it into a number from 0 to 255.</div></div>
<div class="step"><span>2</span><div><b>Uniform decoder:</b> maps that number back to its voltage level. The output looks like a staircase.</div></div>
<div class="step"><span>3</span><div><b>Butterworth low-pass filter:</b> removes the sharp steps and leaves a smooth sine wave. Together these three blocks act as a digital-to-analog converter.</div></div>

<h3 class="sec">How we tested it</h3>
<div class="step"><span>A</span><div><b>Simulink:</b> sine source → PCM encoder → PCM decoder block (the three stages above). The scope showed the input, the bit stream and the decoded output together.</div></div>
<div class="step"><span>B</span><div><b>Proteus:</b> a virtual Arduino Uno produced a PWM signal (the analog equivalent of each sample) and a cascaded low-pass filter turned it back into a sine wave.</div></div>
<div class="step"><span>C</span><div><b>Hardware:</b> the input went into the Arduino's ADC, was encoded into PCM, decoded as PWM and passed through an RC low-pass filter, then viewed on an oscilloscope.</div></div>

<h3 class="sec">Results</h3>
<ul>
<li><b>Simulink:</b> the decoded wave closely followed the input, with small distortion from quantization. There was a small time delay between input and output, which is normal: sampling, buffering and the filter all take time. It changes timing only, not amplitude or frequency.</li>
<li><b>Proteus:</b> the rebuilt wave had the same sine shape, with small ripple from limited PWM resolution and a non-ideal filter.</li>
<li><b>Hardware: this part did not work well, and here is why.</b> With a 100 Hz test signal, the oscilloscope locked onto a 50 Hz wave whatever the input was. That is <b>mains hum</b>: the long unshielded jumper wires and breadboard acted as an antenna for the 50 Hz field from the room's wiring, and a ground loop between the signal generator and the Arduino made it worse.</li>
</ul>

<h3 class="sec">If you rebuild it, avoid our mistake</h3>
<ul>
<li>Keep wires short and twisted, or use shielded cable for the signal.</li>
<li>Connect all grounds (signal generator, Arduino, oscilloscope) at one single point.</li>
<li>Test with a frequency far from 50 Hz (for example 200 Hz) so mains hum is easy to tell apart.</li>
<li>Power the Arduino from a battery or USB power bank instead of a mains adapter while testing.</li>
</ul>

<h3 class="sec">Downloads</h3>
<p class="row"><a class="btn o" href="files/pcm_system.slx?v=20261205" download>Simulink model (.slx)</a></p>
`;

/* ------------------------------------------------------------------ */
D.fsk = `
<h3 class="sec">Overview</h3>
<p>Digital data is sent by changing a carrier wave. In this course work I built every step: simple ASK, FSK and PSK in MATLAB, QPSK and QAM in Simulink with added noise, and finally a real FSK demodulator circuit in Proteus that recovers a typed text message.</p>

<h3 class="sec">Part 1. ASK, FSK and PSK in MATLAB</h3>
<p>Each script sends the 8-bit sequence <code>1 0 1 1 0 0 1 0</code> (1 s per bit, sampled at 1000 Hz) and recovers it with a <b>correlation receiver</b>: multiply each bit's piece of signal by a reference wave and add up the result.</p>
<table class="t"><tr><th>Scheme</th><th>What changes for 1 and 0</th><th>How the receiver decides</th></tr>
<tr><td>ASK</td><td>Carrier on (1) or off (0), f<sub>c</sub> = 10 Hz</td><td>Multiply by the carrier, average over one bit, compare with a 0.25 threshold</td></tr>
<tr><td>FSK</td><td>15 Hz for 1, 5 Hz for 0</td><td>Correlate with both frequencies; the bigger one wins</td></tr>
<tr><td>PSK</td><td>Carrier phase 0° or 180°</td><td>Correlate with the carrier; the sign (+ or −) gives the bit</td></tr></table>
<pre><code>% FSK receiver: compare energy at each frequency for every bit
for k = 1:length(data)
    seg   = fsk_signal((k-1)*N+1 : k*N);
    corr1 = sum(seg .* cos(2*pi*f1*t_bit));   % 15 Hz
    corr0 = sum(seg .* cos(2*pi*f0*t_bit));   % 5 Hz
    recovered(k) = abs(corr1) > abs(corr0);
end</code></pre>
<p>All three recovered the 8 bits exactly.</p>

<h3 class="sec">Part 2. QPSK and QAM with noise (Simulink)</h3>
<p>QPSK sends 2 bits per symbol using 4 phases. QAM changes both amplitude and phase to send even more bits per symbol. I built a transmitter → AWGN noise channel → receiver model for each and looked at the <b>constellation diagram</b> (a plot of where each received symbol lands).</p>
<ul>
<li>Without noise, the points sit exactly on their ideal positions.</li>
<li>With AWGN, each point spreads into a cloud. As long as the clouds do not overlap, the data is still recovered correctly.</li>
<li>QAM's points are closer together than QPSK's, so the same noise causes errors sooner. That is the trade-off: more bits per symbol, less noise tolerance.</li>
</ul>

<h3 class="sec">Part 3. FSK demodulator circuit (Proteus)</h3>
<p><b>Task:</b> we were given an unknown FSK signal carrying a text message. Recover the message with real circuit parts.</p>
<p><b>Structure (non-coherent detection):</b> the signal is split into two paths. Each path has a bandpass filter tuned to one of the two frequencies, then an envelope detector. A comparator decides which path is stronger at each moment, and that is the bit.</p>
<div class="eq">Input → splitter → [BPF at f<sub>space</sub> → envelope] and [BPF at f<sub>mark</sub> → envelope] → comparator → bits → UART → text</div>

<h4>Step 1. Find the two frequencies</h4>
<p>The FFT showed many close peaks between 700 and 1000 Hz, which was hard to read. A small MATLAB script found the two strongest components, and I confirmed them by measuring the period on the oscilloscope:</p>
<table class="t"><tr><th>Tone</th><th>Measured period</th><th>Frequency</th></tr>
<tr><td>Space</td><td>1.05 ms</td><td>≈ 952 Hz</td></tr>
<tr><td>Mark</td><td>1.32 ms</td><td>≈ 757 Hz</td></tr></table>

<h4>Step 2. Design the bandpass filters</h4>
<p>The tones are only about 200 Hz apart, so simple first-order filters were not sharp enough (I tried them first; they let both tones through). I used a second-order <b>Multiple Feedback (MFB)</b> active bandpass filter with one op-amp per channel. Design choices: Q = 13 (narrow), gain A<sub>0</sub> = 1, both capacitors C = 50 nF. Then:</p>
<div class="eq">R<sub>1</sub> = Q / (2π f<sub>0</sub> C A<sub>0</sub>) &nbsp;&nbsp; R<sub>2</sub> = Q / (2π f<sub>0</sub> C (2Q² − A<sub>0</sub>)) &nbsp;&nbsp; R<sub>3</sub> = 2Q / (2π f<sub>0</sub> C)</div>
<table class="t"><tr><th>Component</th><th>Space channel (952 Hz)</th><th>Mark channel (757 Hz)</th></tr>
<tr><td>Input resistor</td><td>43.47 kΩ</td><td>54.66 kΩ</td></tr>
<tr><td>Resistor to ground</td><td>129 Ω</td><td>162.2 Ω</td></tr>
<tr><td>Feedback resistor</td><td>86.9 kΩ</td><td>109.33 kΩ</td></tr>
<tr><td>Capacitors</td><td>2 × 50 nF</td><td>2 × 50 nF</td></tr>
<tr><td>Envelope detector</td><td>Diode + 10 kΩ + 220 nF</td><td>Diode + 10 kΩ + 220 nF</td></tr></table>

<h4>Step 3. Envelope detectors and comparator</h4>
<p>A diode and an RC filter (10 kΩ, 220 nF) turn each filtered tone into a slow DC level: high when that tone is present. The RC time is fast enough to follow bit changes but slow enough to remove the carrier ripple. A third op-amp compares the two levels and outputs a clean digital signal.</p>

<h4>Step 4. Read the message</h4>
<p>The comparator output goes to a UART model (COMPIM) and Proteus's Virtual Terminal at <b>9600 baud, 8 data bits, no parity, 1 stop bit</b>. The hidden text appeared on the terminal, correctly on every run.</p>

<h4>Problems I hit and how I fixed them</h4>
<table class="t"><tr><th>Problem</th><th>Fix</th></tr>
<tr><td>First-order high-pass / low-pass filters could not separate tones 200 Hz apart</td><td>Switched to a second-order MFB bandpass filter with Q = 13</td></tr>
<tr><td>The spectrum was too cluttered to read the frequencies</td><td>Found them numerically in MATLAB and confirmed with oscilloscope periods</td></tr>
<tr><td>The terminal showed garbage</td><td>I had assumed the higher frequency means 1 (the usual convention). In this signal it was the opposite: 952 Hz = 0, 757 Hz = 1. Swapping the comparator inputs fixed it.</td></tr></table>

<h4>Extra check: a full loop</h4>
<p>To prove the demodulator was not just tuned to one given file, I also built an FSK <b>modulator</b>: two oscillators, two CD4016 analog switches and a 7404 inverter so exactly one oscillator is connected for each bit. Feeding its output into the demodulator recovered the message through the whole loop.</p>

<h3 class="sec">What I learned</h3>
<ul>
<li>Close frequencies need higher-order, high-Q filters.</li>
<li>Measure before you design: numbers from MATLAB were more reliable than reading a busy plot.</li>
<li>Never assume a convention (which tone means 1); verify it.</li>
<li>Non-coherent FSK needs no carrier recovery, which makes the receiver simple, at the cost of two well-matched filters.</li>
</ul>

<h3 class="sec">Downloads</h3>
<p class="row"><a class="btn o" href="files/ask_mod_demod.m?v=20261205" download>ASK (MATLAB)</a><a class="btn o" href="files/fsk_mod_demod.m?v=20261205" download>FSK (MATLAB)</a><a class="btn o" href="files/psk_mod_demod.m?v=20261205" download>PSK (MATLAB)</a><a class="btn o" href="files/qpsk_awgn.slx?v=20261205" download>QPSK (Simulink)</a><a class="btn o" href="files/qam_awgn.slx?v=20261205" download>QAM (Simulink)</a><a class="btn o" href="files/fsk_demodulator_proteus.pdsprj?v=20261205" download>FSK demodulator (Proteus)</a></p>
`;

/* ------------------------------------------------------------------ */
D.transformer = `
<h3 class="sec">Overview</h3>
<p>Designing a three-phase distribution transformer by hand takes dozens of linked formulas: change one value and everything after it changes. I wrote a single C++ program that does the full design in one run, from the core size to the total weight, so different inputs can be tried in seconds.</p>

<h3 class="sec">Inputs</h3>
<table class="t"><tr><th>Input</th><th>What it sets</th></tr>
<tr><td>Student ID</td><td>The last two digits R set the rating: kVA = 25 + 5R. Even R → 6600 / 415 V; odd R → 11000 / 400 V. (This is how the course gave each student a different transformer.)</td></tr>
<tr><td>LV layers</td><td>How many layers the low-voltage winding is wound in</td></tr>
<tr><td>HV layers</td><td>How many layers the high-voltage winding is wound in</td></tr></table>
<p class="mu sm">Fixed design values: 50 Hz, 3 legs, CRGO steel 0.35 mm, B<sub>m</sub> = 1.7 T to start, 7-step core, iron space factor 0.88, stacking factor 0.92, current density 2.5 A/mm², 75 °C.</p>

<h3 class="sec">What the program calculates, in order</h3>
<ol class="build">
<li><b>Voltage per turn:</b> E<sub>t</sub> = √(S/3) / 40, with S in VA.</li>
<li><b>Core:</b> net area A<sub>i</sub> = E<sub>t</sub> / (4.44 f B<sub>m</sub>), then core diameter, rounded up, then the actual flux density is recalculated.</li>
<li><b>Window:</b> space factor K<sub>w</sub> = 10 / (30 + kV<sub>HV</sub>), window area A<sub>w</sub> = S / (3.33 A<sub>i</sub> K<sub>w</sub> δ B<sub>m</sub> f).</li>
<li><b>Turns:</b> LV turns from phase voltage, HV turns with +5% for tappings.</li>
<li><b>Conductors:</b> LV strip size (thickness × width searched to fit the area), HV round wire diameter.</li>
<li><b>Winding layout:</b> turns per layer, coil heights and thicknesses, mean length of turn, window height and width.</li>
<li><b>Impedance:</b> % reactance, % resistance and % impedance.</li>
<li><b>Frame and weights:</b> overall dimensions, iron weight, copper weight.</li>
<li><b>Losses and performance:</b> core loss, copper and stray loss, efficiency at full, ¾ and ½ load, regulation at unity and 0.8 lagging power factor, no-load current.</li>
<li><b>Tank and cooling:</b> tank size, temperature rise, number of cooling tubes, oil volume and weight, and the total weight.</li>
</ol>

<h3 class="sec">Example run</h3>
<p>Input: ID ending in 33, 2 LV layers, 8 HV layers → <b>190 kVA, 11000 / 400 V</b>. Some of the program's output:</p>
<table class="t"><tr><th>Result</th><th>Value</th></tr>
<tr><td>Voltage per turn</td><td>6.29 V</td></tr>
<tr><td>Core diameter</td><td>171.9 mm</td></tr>
<tr><td>LV / HV turns per phase</td><td>36 / 1835</td></tr>
<tr><td>LV current</td><td>274.2 A</td></tr>
<tr><td>% impedance</td><td>3.45 %</td></tr>
<tr><td>Core loss / total loss</td><td>593 W / 3097 W</td></tr>
<tr><td>Efficiency (full load, unity pf)</td><td>98.40 %</td></tr>
<tr><td>Regulation (full load, 0.8 pf lagging)</td><td>2.92 %</td></tr>
<tr><td>No-load current</td><td>2.42 % of full-load current</td></tr>
<tr><td>Temperature rise / cooling tubes</td><td>66 °C / 28 tubes</td></tr>
<tr><td>Oil needed</td><td>354 litres</td></tr>
<tr><td>Total weight</td><td>≈ 1351 kg</td></tr></table>

<h3 class="sec">Run it yourself</h3>
<ol class="build">
<li>Download the source below (or get it from GitHub).</li>
<li>Compile with any C++ compiler, for example: <code>g++ transformer_design.cpp -o transformer</code></li>
<li>Run it and type an ID, the number of LV layers and the number of HV layers.</li>
<li>Change the layer counts and compare % impedance, losses and window size to see the trade-offs.</li>
</ol>

<h3 class="sec">Extra task</h3>
<p>As an extra task from the teacher, our group also designed and built an inductor.</p>

<h3 class="sec">Downloads</h3>
<p class="row"><a class="btn o" href="files/transformer_design.cpp?v=20261205" download>C++ source (.cpp)</a></p>
`;

/* ------------------------------------------------------------------ */
D.thesis = `
<p class="mu"><b>Full title:</b> Comparative Study of Machine-Learning and Graph Neural Network Models for Transient Stability Assessment of Renewable-Integrated IEEE 9-Bus and 39-Bus Systems</p>

<h3 class="sec">The problem</h3>
<p>When a fault hits a power grid, the generators must stay in step, or the grid can fail. Power grids are changing fast: solar and wind plants connect through inverters and have no spinning mass, so the grid has less inertia and reacts differently after a fault. Engineers check this "transient stability" with time-domain simulation, which is accurate but too slow to run for every possible fault in real time. Fast AI models could help, but which one works best, and which still works on situations it has never seen?</p>

<h3 class="sec">How we approached it</h3>
<div class="step"><span>1</span><div><b>Build the grids.</b> Two standard public test grids, IEEE 9-bus and IEEE 39-bus, modelled in Python with the open-source simulator ANDES, including inverter-based renewable plants.</div></div>
<div class="step"><span>2</span><div><b>Check the simulator.</b> Results were compared with textbook theory, for example that the critical clearing time scales with the square root of inertia.</div></div>
<div class="step"><span>3</span><div><b>Simulate faults.</b> About 9,800 labelled fault scenarios at four renewable shares (0%, 25%, 50%, 75%), each marked stable or unstable. The pipeline is reproducible: fixed random seed, parallel runs and automatic resume.</div></div>
<div class="step"><span>4</span><div><b>Train five models fairly.</b> From a simple one-number rule up to SVM, neural networks (MLP) and graph neural networks (GCN) that read the grid as a network of buses and lines. Every model got the same data and the same tuning effort.</div></div>
<div class="step"><span>5</span><div><b>Test them on harder cases.</b> Five generalisation tests: faults on lines never seen in training, an unseen part of the grid, a new renewable share, and very little training data. Differences were checked with paired Wilcoxon tests and Holm correction.</div></div>
<div class="step"><span>6</span><div><b>Make it repeatable.</b> Step-by-step Colab notebooks rebuild the whole dataset from scratch and match the original results exactly.</div></div>

<h3 class="sec">Key takeaway</h3>
<p>Graph neural networks were the clear winners on the small grid for unseen lines. On the larger grid, a well-tuned simpler model was just as good or better in most tests. Graph models kept one real advantage: handling a whole unseen region of the grid.</p>
<p><b>Lesson:</b> advanced AI models must always be compared against well-tuned simple baselines.</p>

<h3 class="sec">Workflow</h3>
<div class="eq">Build grid → add renewables → simulate faults → label stable / unstable → train models → test generalisation</div>

<h3 class="sec">Publication</h3>
<p>A conference paper based on this work is currently under review. Detailed result tables, the dataset and code will be shared after the review decision and with the supervisor's permission.</p>
`;

/* ------------------------------------------------------------------ */
D["own-scan"] = `
<div class="card note"><b>Who made this.</b> The code was written by <b>Claude</b>, an AI assistant by Anthropic. <b>My part:</b> the idea; the feature list; choosing the designs; giving 99 of my own page photos to improve the page finder; testing versions on my phone (CMF Phone 2 Pro) and reporting what was wrong. I do not claim Kotlin or C++ image processing as my own skills.</div>

<p class="row"><a class="btn" href="files/OWN-Scan-v2.0.apk" download>Download for Android (APK, 27.8 MB)</a></p>
<p class="mu sm">Test version 2.0, for 64-bit phones with Android 10 or newer. Open the file on your phone and allow the install when Android asks. Google Drive backup may not work for you yet; everything else works without it. Uninstalling the app deletes scans that are not backed up.</p>

<h3 class="sec">At a glance</h3>
<table class="t">
<tr><th>Version</th><td>2.0 (26 Dec 2026)</td></tr>
<tr><th>Platform</th><td>Android, with a small Windows app for backed-up scans</td></tr>
<tr><th>Status</th><td>Test version. I am still testing it on my phone. A personal app, not on the Play Store. The source code is not published yet.</td></tr>
<tr><th>Made by</th><td>Planned and tested by me, coded by Claude (AI)</td></tr>
<tr><th>Based on</th><td>The page-detection model started from the open-source app <a href="https://github.com/egdels/makeacopy">MakeACopy</a> (Apache 2.0)</td></tr></table>

<h3 class="sec">The problem</h3>
<p>I wanted a scanner like the popular ones, but with only the parts I need: good auto-crop, a clean "Magic Color" look and quick PDF sharing. No ads, no login and no watermark.</p>

<h3 class="sec">What it does</h3>
<div class="grid">
<div class="card"><h4>Auto-crop</h4><p>Finds the page and straightens it, including curved book pages. The corners can be dragged by hand with a magnifier.</p></div>
<div class="card"><h4>Magic Color</h4><p>A clean look with a strength slider. Also Original, No Shadow, Grayscale and B&amp;W.</p></div>
<div class="card"><h4>Auto photo</h4><p>Takes the picture when the phone is steady and the whole page is visible.</p></div>
<div class="card"><h4>Finger removal</h4><p>Cleans fingers from the page, with Undo. An Erase tool removes stains and marks.</p></div>
<div class="card"><h4>ID card mode</h4><p>Puts the front and back on one A4 page. "No shine" joins two photos to remove a reflection.</p></div>
<div class="card"><h4>Multi-page scans</h4><p>Put many pages in one scan, or import pictures from the gallery.</p></div>
<div class="card"><h4>Share only some pages</h4><p>Pick pages or type a range like 1‑5, 8. PDF or JPG in three sizes.</p></div>
<div class="card"><h4>Organise</h4><p>Folders, search, reorder, trash, list or grid view.</p></div>
<div class="card"><h4>Optional backup</h4><p>Backs up to Google Drive, where the app can only see the files it made itself. Scanning works offline.</p></div>
</div>

<h3 class="sec">Three themes</h3>
<div class="gal">
<figure><img loading="lazy" data-zoom src="img/ownscan-themes.jpg" alt="Drawing of the home screen in the Marker, Index tabs and Blocks themes"><figcaption>Home screen in Marker, Index tabs and Blocks. Design drawing with sample names, not a screenshot.</figcaption></figure>
<figure><img loading="lazy" data-zoom src="img/ownscan-edit.jpg" alt="Drawing of the edit screen in the Marker, Index tabs and Blocks themes"><figcaption>Edit screen in the same themes. Also a design drawing, not a screenshot.</figcaption></figure>
</div>

<h3 class="sec">How a page is processed</h3>
<p>The page is found by a small neural network (ncnn) that runs on the phone.</p>
<img class="sh" style="width:560px" data-zoom src="img/ownscan-pipeline.jpg" alt="Five steps: 1. find the page and refine its edges, 2. correct the tilt and straighten curves, 3. turn sideways pages upright, 4. remove shadows and fingers and add the filter, 5. prepare the PDF or JPG in the background"><div class="cap">From photo to finished page (simplified drawing). Click to enlarge.</div>

<h3 class="sec">Test results</h3>
<table class="t"><tr><th>Test</th><th>Result</th></tr>
<tr><td>Auto-crop, 1,000 labelled photos not used for tuning (v1.0)</td><td>All four corners within 1% in about 96%</td></tr>
<tr><td>Hardest case: white paper on a white background (v1.0)</td><td>About 64%</td></tr>
<tr><td>My own 99 book-page photos (v1.8)</td><td>99 of 99 cropped, 43 sideways ones turned</td></tr>
<tr><td>Hard ID card photos (v1.4)</td><td>Card found in 84 of 96</td></tr></table>
<p class="mu sm">These tests were run by Claude on a computer. The 99 photos were also used to train the page finder, so that result is not an independent test.</p>

<h3 class="sec">Known limits</h3>
<ul><li>Writing hidden under a finger can't be recovered. The app suggests a retake.</li>
<li>Version 1.8 takes about 50% longer per page than 1.7, because it also straightens curved pages.</li></ul>

<h3 class="sec">Version history</h3>
<table class="t"><tr><th>Version</th><th>What changed</th></tr>
<tr><td>2.0</td><td>Three themes, a new scan animation and a crash fix in the page finder</td></tr>
<tr><td>1.9</td><td>Pages are prepared in the background, so export is quick</td></tr>
<tr><td>1.8</td><td>Curved book pages straightened; crop and rotate problems from 1.7 fixed</td></tr>
<tr><td>1.7</td><td>Auto-rotate, page finder trained on my photos, finger removal, Erase tool, sharper Magic Color</td></tr>
<tr><td>1.6</td><td>Auto photo rebuilt, ID card photo always kept in full, Windows app fixed</td></tr>
<tr><td>1.5</td><td>Share chosen pages, pages-first grid, Google sign-in in the Windows app</td></tr>
<tr><td>1.4</td><td>ID card crop, No shine, Google Drive backup, first Windows app</td></tr>
<tr><td>1.1 – 1.3</td><td>Bent page edges straightened, folders, search, trash, ID card mode</td></tr>
<tr><td>1.0</td><td>First version (25 Dec 2026): auto-crop, Magic Color, filters, multi-page scans, PDF or JPG</td></tr></table>

<h3 class="sec">Documents on GitHub</h3>
<ol class="build">
<li><a href="https://github.com/amitkumardey138/own-scan/blob/main/docs/01-features.md">Features</a></li>
<li><a href="https://github.com/amitkumardey138/own-scan/blob/main/docs/02-how-it-works.md">How it works</a></li>
<li><a href="https://github.com/amitkumardey138/own-scan/blob/main/docs/03-testing.md">Testing</a></li>
<li><a href="https://github.com/amitkumardey138/own-scan/blob/main/docs/04-versioning-and-releases.md">Versioning and releases</a></li>
<li><a href="https://github.com/amitkumardey138/own-scan/blob/main/docs/05-privacy.md">Privacy</a></li>
<li><a href="https://github.com/amitkumardey138/own-scan/blob/main/docs/06-credits.md">Credits</a></li>
</ol>
<p>Every change in every version is in the <a href="https://github.com/amitkumardey138/own-scan/blob/main/CHANGELOG.md">changelog</a>.</p>

<h3 class="sec">Technology used (by Claude)</h3>
<span class="tag">Kotlin</span><span class="tag">Jetpack Compose</span><span class="tag">CameraX</span><span class="tag">C++</span><span class="tag">OpenCV</span><span class="tag">ncnn</span><span class="tag">Google Drive API</span>
`;

/* ------------------------------------------------------------------ */
D["own-music"] = `
<div class="card note"><b>Who made this.</b> OWN Music is a modified version of <a href="https://github.com/isaiahscape/shift">Shift</a>, an open-source music player. The interface and many features come from Shift and its contributors. The changes and the new USB audio engine were written by <b>Claude</b>, an AI assistant by Anthropic. <b>My part:</b> the idea and requirements; choosing the base app, logo and animations; testing versions on my phone with my own DAC; reporting drops and bugs; and deciding which features to keep or remove.</div>

<h3 class="sec">At a glance</h3>
<table class="t">
<tr><th>Version</th><td>1.7 (Dec 2026)</td></tr>
<tr><th>Platform</th><td>Android</td></tr>
<tr><th>Status</th><td>Finished and works on my phone. The app and its source code are not published yet. When the app is shared, its full source code will be shared with it.</td></tr>
<tr><th>Made by</th><td>Planned and tested by me, coded by Claude (AI), on top of Shift</td></tr>
<tr><th>Based on</th><td>Shift, GPL-3.0. OWN Music is under the same licence.</td></tr>
<tr><th>Tested with</th><td>CMF Phone 2 Pro (Android 16), JCally JM6 Pro DAC and CCA CRA earphones. Not tested with other phones or DACs.</td></tr></table>

<h3 class="sec">The problem</h3>
<p>I listen through a small USB DAC. Android normally mixes and can resample the sound before it reaches the DAC. Another player's exclusive mode avoids that, but it disconnected whenever the plug moved while I was walking. A test on my phone also showed that it offers no built-in bit-perfect mode. I wanted untouched sound that also survives a loose plug.</p>

<h3 class="sec">What was added to Shift</h3>
<div class="grid">
<div class="card"><h4>Exclusive USB output</h4><p>Its own USB audio driver sends the song's samples straight to the DAC at the song's own sample rate.</p></div>
<div class="card"><h4>Exclusive or Android</h4><p>One switch chooses between bit-perfect output and normal sound shared with other apps.</p></div>
<div class="card"><h4>Live DAC status</h4><p>Shows the connection, the output format, and how many drops happened and were recovered.</p></div>
<div class="card"><h4>DAC volume</h4><p>Controls the hardware volume of the DAC.</p></div>
<div class="card"><h4>Setup and settings</h4><p>A first-run setup, and a choice of simple or advanced settings.</p></div>
<div class="card"><h4>Motion</h4><p>A live DAC pill, a record that slows down on pause and an edge glow that follows the music.</p></div>
</div>

<h3 class="sec">Auto-reconnect and Library Cleanup</h3>
<div class="gal">
<figure><img loading="lazy" data-zoom src="img/ownmusic-reconnect.jpg" alt="Five steps: the song is playing, the DAC drops, the song waits, the DAC is back, and the song continues from the same place"><figcaption>Auto-reconnect: if the DAC drops, the song waits and continues from the same place.</figcaption></figure>
<figure><img loading="lazy" data-zoom src="img/ownmusic-cleanup.jpg" alt="Drawing with sample names: two halves of a split album become one album, and three copies of a song become one entry that plays the FLAC copy"><figcaption>Library Cleanup: fixes albums split by messy tags and hides duplicates. The names are samples. It can also check with MusicBrainz.</figcaption></figure>
</div>

<h3 class="sec">How the sound travels</h3>
<img class="sh" style="width:560px" data-zoom src="img/ownmusic-sound-path.jpg" alt="Diagram: in exclusive mode the song goes through the OWN USB driver to the DAC with the same samples and rate. In Android mode it goes through the Android mixer, where it is mixed and can be resampled"><div class="cap">Exclusive mode skips the Android mixer (simplified). Click to enlarge.</div>

<h3 class="sec">Known limits</h3>
<ul><li>In exclusive mode, other apps can't use the DAC. Switch to Android mode or replug the DAC to share it.</li>
<li>In exclusive mode the sound can start loud. Check the volume before putting earphones in.</li></ul>

<h3 class="sec">Version history</h3>
<table class="t"><tr><th>Version</th><th>What changed</th></tr>
<tr><td>1.7</td><td>Current version. Same code as 1.5, with a higher number so that it installs over 1.6</td></tr>
<tr><td>1.6 – 1.6.2</td><td>Withdrawn. Tried sharing the DAC with other apps, but it was not worth it in daily use</td></tr>
<tr><td>1.5</td><td>Faster DAC pill, instant switch to exclusive mode, edge glow</td></tr>
<tr><td>1.4</td><td>New animations and a "Motion &amp; effects" setting</td></tr>
<tr><td>1.3</td><td>Unused features removed: app size from 36.4 MB to 15.9 MB. First-run setup, simple and advanced settings</td></tr>
<tr><td>1.2</td><td>New logo and name, Library Cleanup, DAC card on the home screen</td></tr>
<tr><td>1.1</td><td>Own playback engine with exclusive USB mode</td></tr>
<tr><td>1.0</td><td>Rebuilt on Shift's source code</td></tr>
<tr><td>0.1 – 0.4</td><td>Test app for the USB driver, auto-reconnect and a drops report</td></tr></table>


<h3 class="sec">Documents on GitHub</h3>
<ol class="build">
<li><a href="https://github.com/amitkumardey138/own-music/blob/main/docs/01-features.md">Features</a></li>
<li><a href="https://github.com/amitkumardey138/own-music/blob/main/docs/02-how-it-works.md">How it works</a></li>
<li><a href="https://github.com/amitkumardey138/own-music/blob/main/docs/03-testing.md">Testing</a></li>
<li><a href="https://github.com/amitkumardey138/own-music/blob/main/docs/04-versioning-and-releases.md">Versioning and releases</a></li>
<li><a href="https://github.com/amitkumardey138/own-music/blob/main/docs/05-licence-and-credits.md">Licence and credits</a></li>
</ol>
<p>Every change in every version is in the <a href="https://github.com/amitkumardey138/own-music/blob/main/CHANGELOG.md">changelog</a>.</p>

<h3 class="sec">Technology used (by Claude)</h3>
<span class="tag">Kotlin</span><span class="tag">Jetpack Compose</span><span class="tag">Media3</span><span class="tag">FFmpeg</span><span class="tag">C</span><span class="tag">USB Audio Class</span>
`;
