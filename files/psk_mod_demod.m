clear all; close all; clc;

data = [1 0 1 1 0 0 1 0];
Tb = 1; fc = 10; fs = 1000;
N = Tb * fs;
t_bit = (0:N-1)/fs;

psk_signal = []; time = [];
for k = 1:length(data)
    if data(k) == 1, phase = 0; else phase = pi; end
    psk_signal = [psk_signal, cos(2*pi*fc*t_bit + phase)];
    time = [time, t_bit + (k-1)*Tb];
end
data_expanded = repelem(data, N);

recovered = zeros(1, length(data));
corr_values = zeros(1, length(data));
for k = 1:length(data)
    idx = (k-1)*N + 1 : k*N;
    corr_val = sum(psk_signal(idx) .* cos(2*pi*fc*t_bit));
    corr_values(k) = corr_val;
    if corr_val > 0, recovered(k) = 1; else recovered(k) = 0; end
end
recovered_expanded = repelem(recovered, N);

figure('Name', 'BPSK Modulation & Demodulation', 'Color', 'white');

subplot(5,1,1);
plot(time, data_expanded, 'Color', [0.85 0.33 0.10], 'LineWidth', 2);
title('(a) Binary Data'); xlabel('t (s)'); ylim([-0.2 1.5]); grid on;

subplot(5,1,2);
plot(time, cos(2*pi*fc*time), 'Color', [0.47 0.67 0.19]);
title(['(b) Reference Carrier fc = ' num2str(fc) ' Hz']); xlabel('t (s)'); ylim([-1.2 1.2]); grid on;

subplot(5,1,3);
plot(time, psk_signal, 'Color', [0.00 0.45 0.74], 'LineWidth', 1);
title('(c) BPSK Modulated Signal'); xlabel('t (s)'); ylabel('Amplitude'); ylim([-1.2 1.2]); grid on;

subplot(5,1,4);
stem(1:length(data), corr_values, 'filled', 'MarkerSize', 6, 'LineWidth', 1.5, 'Color', [0.56 0.18 0.56]);
title('(d) Coherent Correlator Output'); xlabel('Bit index'); ylabel('Value');
xlim([0.8 length(data)+0.2]); ylim([min(corr_values)-50 max(corr_values)+50]); grid on;

subplot(5,1,5);
plot(time, recovered_expanded, 'Color', [0.93 0.69 0.13], 'LineWidth', 2);
title('(e) Recovered Binary Data'); xlabel('t (s)'); ylim([-0.2 1.5]); grid on;