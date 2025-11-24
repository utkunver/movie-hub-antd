import React from 'react';

// Fonksiyonu burada tekrar tanımlayabilir veya ayrı bir dosyadan import edebilirsiniz.
interface TimeDuration {
    hours: number;
    minutes: number;
}

const convertMinutesToHoursAndMinutes = (totalMinutes: number): TimeDuration => {
    if (totalMinutes < 0) {
        return {hours: 0, minutes: 0};
    }
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    return {hours, minutes};
};


// Bileşenin beklediği prop'ların tipini tanımlıyoruz.
interface SureGostericiProps {
    /** Toplam dakika süresi (örneğin 110). */
    dakika: number | null;
}

/**
 * Verilen dakika süresini "X saat Y dk" formatında gösteren bileşen.
 */
const SureGosterici: React.FC<SureGostericiProps> = ({dakika}) => {
    // Gelen prop'un geçerliliğini kontrol edelim.
    if (dakika === null || dakika === undefined || isNaN(dakika) || dakika < 0) {
        return <span>Geçersiz süre</span>;
    }

    // Fonksiyonu çağırıyoruz. TypeScript sayesinde dönüş tipinin TimeDuration olduğunu biliyoruz.
    const {hours, minutes} = convertMinutesToHoursAndMinutes(dakika);

    const parts: string[] = [];

    if (hours > 0) {
        // Saat varsa "X saat" ifadesini ekle
        parts.push(`${hours} sa`);
    }

    if (minutes > 0 || (hours === 0 && minutes === 0)) {
        // Dakika varsa veya toplam süre 0'sa (0 dk) ifadesini ekle
        parts.push(`${minutes} dk`);
    }

    // Saat ve dakika ifadelerini birleştirir (Örn: "1 saat 50 dk")
    const sureMetni = parts.join(' ');

    return (
        <span className="sure-gosterim" title={`${dakika} dakika`}>
      {sureMetni}
    </span>
    );
};

export default SureGosterici;