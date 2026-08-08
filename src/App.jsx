import { useState, useEffect } from 'react';
import './index.css';

function App() {
  const [step, setStep] = useState('onboarding'); // 'onboarding', 'story', 'grid', 'emergency'
  const [age, setAge] = useState('');
  const [timer, setTimer] = useState(90);

  const handleAgeSubmit = (e) => {
    e.preventDefault();
    if (age && !isNaN(age) && age > 0) {
      setStep('story');
    }
  };

  const stories = {
    young: {
      title: "Geç Kaldığını Mı Sanıyorsun?",
      content: `Harrison Ford 30 yaşına kadar marangozluk yaptı. J.K. Rowling 30 yaşında devlet yardımıyla geçinen depresyondaki bekar bir anneydi. 
      Şu an ${age} yaşındasın. Herkes sana yalan söyledi. Elon Musk gibi babadan zenginleri unut. Sen sıfır noktasındasın. Ve oyun daha yeni başlıyor.`
    },
    older: {
      title: "Geri Dönüş Zamanı",
      content: `David Goggins senin yaşındayken 135 kiloydu, okuma yazmayı zor söküyordu, böcek ilaçlıyordu ve hayattan nefret ediyordu. Babası zengin değildi, o bataklıktan kendi çıktı.
      Şu an ${age} yaşındasın. İpin ucunun kaçtığını düşünüyorsun. Hayır. Sadece henüz uyanmadın.`
    }
  };

  const currentStory = age < 25 ? stories.young : stories.older;

  const totalWeeks = 4000;
  const pastWeeks = Math.floor(age * 52);

  const startEmergency = () => {
    setStep('emergency');
    setTimer(90);
  };

  useEffect(() => {
    let interval;
    if (step === 'emergency' && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else if (timer === 0) {
      setStep('grid');
    }
    return () => clearInterval(interval);
  }, [step, timer]);

  return (
    <div className="fade-in">
      {step === 'onboarding' && (
        <div className="onboarding-container fade-in">
          <h1>NOT TOMORROW</h1>
          <h2>Kaç yaşındasın?</h2>
          <form onSubmit={handleAgeSubmit}>
            <input 
              type="number" 
              value={age} 
              onChange={(e) => setAge(e.target.value)} 
              min="10" 
              max="100"
              autoFocus
            />
            <button type="submit">İlerle</button>
          </form>
        </div>
      )}

      {step === 'story' && (
        <div className="onboarding-container fade-in">
          <h1>{currentStory.title}</h1>
          <div className="story-container">
            <p>{currentStory.content}</p>
          </div>
          <br/>
          <button onClick={() => setStep('grid')}>Gerçekle Yüzleş</button>
        </div>
      )}

      {step === 'grid' && (
        <div className="fade-in">
          <h1>Zamanın Akıyor</h1>
          <p>İnsan ömrü ortalama 4000 haftadır. Gri kareler çoktan bitti. Kırmızı nokta şu anın. Beyaz kareler ise elinde kalan tek şey.</p>
          <div className="time-grid">
            {Array.from({ length: totalWeeks }).map((_, i) => (
              <div 
                key={i} 
                className={`grid-cell ${i < pastWeeks ? 'past' : ''} ${i === pastWeeks ? 'current' : ''}`}
              />
            ))}
          </div>
          <br/>
          <br/>
          <button className="danger-btn" onClick={startEmergency}>KRİZDEYİM (90 SANİYE)</button>
        </div>
      )}

      {step === 'emergency' && (
        <div className="onboarding-container fade-in">
          <h1 style={{color: '#ff3333'}}>BEKLE.</h1>
          <div className="timer-display">
            {timer}
          </div>
          <p className="bold">Şu an beynin senden ucuz bir dopamin patlaması istiyor.</p>
          <p>Eğer yaparsan, 5 dakika sürecek. Sonrasında prolaktin seviyen artacak, testosteron reseptörlerin duyarsızlaşacak ve 24 saat boyunca kendini bir hiç gibi hissedeceksin.</p>
          <p>Sadece bu sürenin bitmesini bekle. Can sıkıntısı senin düşmanın değil, zihninin dinlenme şeklidir.</p>
          <br/>
          {timer === 0 ? (
            <button onClick={() => setStep('grid')}>KAZANDIN.</button>
          ) : (
            <button className="secondary-btn" onClick={() => setStep('grid')}>İPTAL ET (PES ET)</button>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
