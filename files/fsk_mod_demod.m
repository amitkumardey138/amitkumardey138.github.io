%%fsk_mod_demod.m
clear all; close all; clc;

data = [1 0 1 1 0 0 1 0];
Tb = 1; fs = 1000; f1 = 15; f0 = 5;
N = Tb * fs;
t_bit = (0:N-1)/fs;

fsk_signal = []; time = [];
for k = 1:length(data)
    if data(k) == 1
        segment = cos(2*pi*f1*t_bit);
    else
        segment = cos(2*pi*f0*t_bit);
    end
    fsk_signal = [fsk_signal, segment];
    time = [time, t_bit + (k-1)*Tb];
end
data_expanded = repelem(data, N);

recovered = zeros(1, length(data));
corr1_all = zeros(1, length(data));
corr0_all = zeros(1, length(data));
for k = 1:length(data)
    idx = (k-1)*N + 1 : k*N;
    seg = fsk_signal(idx);
    corr1 = sum(seg .* cos(2*pi*f1*t_bit));
    corr0 = sum(seg .* cos(2*pi*f0*t_bit));
    corr1_all(k) = corr1;
    corr0_all(k) = corr0;
    if abs(corr1) > abs(corr0)
        recovered(k) = 1;
    else
        recovered(k) = 0;
    end
end
recovered_expanded = repelem(recovered, N);

figure('Name', 'FSK Modulation & Demodulation', 'Color', 'white');

subplot(6,1,1);
plot(time, data_expanded, 'LineWidth', 2);
title('(a) Binary Data'); xlabel('t (s)'); ylim([-0.2 1.5]); grid on;

subplot(6,1,2);
plot(time, cos(2*pi*f1*time), 'Color', [0.5 0.5 0.5]);
title(['(b) High-Freq Carrier f1 = ' num2str(f1) ' Hz']); xlabel('t (s)'); ylim([-1.2 1.2]); grid on;

subplot(6,1,3);
plot(time, cos(2*pi*f0*time), 'Color', [0.5 0.5 0.5]);
title(['(c) Low-Freq Carrier f0 = ' num2str(f0) ' Hz']); xlabel('t (s)'); ylim([-1.2 1.2]); grid on;

subplot(6,1,4);
plot(time, fsk_signal, 'Color', [0.2 0.4 0.2]);
title('(d) FSK Modulated Signal'); xlabel('t (s)'); ylabel('Amplitude'); ylim([-1.2 1.2]); grid on;

subplot(6,1,5);
bit_indices = 1:length(data);
plot(bit_indices, corr1_all, '-o', 'Color', 'green', 'LineWidth', 1.5, 'MarkerFaceColor', 'blue'); hold on;
plot(bit_indices, corr0_all, '-o', 'Color', 'cyan',  'LineWidth', 1.5, 'MarkerFaceColor', 'red');
title('(e) Correlator Outputs (Blue=f1, Red=f0)'); xlabel('Bit index'); ylabel('Value');
xlim([0.8 length(data)+0.2]); ylim([min([corr1_all corr0_all])-50 max([corr1_all corr0_all])+50]);
legend('Corr with f1', 'Corr with f0', 'Location', 'southeast'); grid on;

subplot(6,1,6);
plot(time, recovered_expanded, 'LineWidth', 2);
title('(f) Recovered Binary Data'); xlabel('t (s)'); ylim([-0.2 1.5]); grid on;