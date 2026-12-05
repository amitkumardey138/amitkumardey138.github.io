clear all; close all; clc;

data = [1 0 1 1 0 0 1 0];
Tb = 1; fc = 10; fs = 1000;
N = Tb * fs;
t_bit = (0:N-1)/fs;

ask_signal = []; time = [];
for k = 1:length(data)
    if data(k) == 1, segment = cos(2*pi*fc*t_bit); else segment = zeros(1,N); end
    ask_signal = [ask_signal, segment];
    time = [time, t_bit + (k-1)*Tb];
end
data_expanded = repelem(data, N);

demod_filtered = filter(ones(1,N)/N, 1, ask_signal .* cos(2*pi*fc*time));

threshold = 0.25;
recovered = zeros(1, length(data));
for k = 1:length(data)
    if demod_filtered(k*N) > threshold, recovered(k) = 1; else recovered(k) = 0; end
end
recovered_expanded = repelem(recovered, N);

figure('Name', 'ASK (OOK) Modulation & Demodulation', 'Color', 'white');

subplot(5,1,1);
plot(time, data_expanded, 'Color', [0.20 0.60 0.80], 'LineWidth', 2);
title('(a) Original Binary Data'); xlabel('Time (s)'); ylabel('Bit'); ylim([-0.2 1.5]); grid on;

subplot(5,1,2);
plot(time, cos(2*pi*fc*time), 'Color', [0.80 0.60 0.20]);
title('(b) Unmodulated Carrier Signal'); xlabel('Time (s)'); ylabel('Amplitude'); ylim([-1.2 1.2]); grid on;

subplot(5,1,3);
plot(time, ask_signal, 'Color', [0.76 0.15 0.42], 'LineWidth', 1);
title('(c) ASK Modulated Signal (OOK)'); xlabel('Time (s)'); ylabel('Amplitude'); ylim([-1.2 1.2]); grid on;

subplot(5,1,4);
plot(time, demod_filtered, 'Color', [0.18 0.72 0.42], 'LineWidth', 1.5);
title('(d) Envelope After Low-Pass Filter'); xlabel('Time (s)'); ylabel('Amplitude'); ylim([-0.2 0.7]); grid on;

subplot(5,1,5);
plot(time, recovered_expanded, 'Color', [0.58 0.20 0.82], 'LineWidth', 2);
title('(e) Recovered Binary Data'); xlabel('Time (s)'); ylabel('Bit'); ylim([-0.2 1.5]); grid on;