function secimAl(metin) {
  const cevap = prompt(metin);
  return cevap ? cevap.trim().toLowerCase() : "";
}

function main() {
  alert(
    "Hikaye Özeti:\n\n" +
    "Yusuf, yaz tatilinde dedesinin eski çiftlik evine gitmek ister. " +
    "Ancak çiftlik evinin kapısını açan eski demir anahtar kaybolmuştur. " +
    "Köy yolunda hava kararırken Yusuf hem anahtarı bulmak hem de gece olmadan çiftliğe ulaşmak zorundadır."
  );

  alert("Hazır mısın?");
  step1();
}

function step1() {
  const answer = secimAl(
    "Yusuf, sırt çantasını omzuna takıp köyün çıkışındaki taş yola doğru yürüdü.\n\n" +
    "Uzakta dedesinin çiftlik evi görünüyordu ama kapıyı açacak olan eski demir anahtar cebinde yoktu.\n" +
    "Önünde üç yol vardı:\n\n" +
    "a - Eski çeşmenin olduğu yola git\n" +
    "b - Terk edilmiş ahıra bak\n" +
    "c - Orman patikasından kestirme yap"
  );

  if (answer === "a") {
    return cesme();
  } else if (answer === "b") {
    return ahir();
  } else if (answer === "c") {
    return orman();
  } else {
    alert("Geçersiz seçim. Sadece a, b veya c yaz.");
    return step1();
  }
}

function cesme() {
  const answer = secimAl(
    "Yusuf eski taş çeşmeye yaklaştı. Çeşmenin suyu artık çok az akıyordu.\n" +
    "Taşların üzerinde yosunlar vardı. Çeşmenin yanında küçük bir metal parıltısı fark etti.\n\n" +
    "Yaklaşınca bunun bir anahtar değil, paslı bir düğme olduğunu gördü.\n" +
    "Ama çeşmenin arkasındaki toprağa çizilmiş bir ok işareti vardı.\n\n" +
    "Ok eski ahırı gösteriyordu.\n\n" +
    "a - Ahıra git\n" +
    "b - Çeşmenin etrafını biraz daha ara\n" +
    "c - Geri dönüp orman yoluna sap"
  );

  return step2("cesme", answer);
}

function ahir() {
  const answer = secimAl(
    "Yusuf ahıra girdiğinde eski tahta kapı gıcırdayarak açıldı.\n" +
    "İçerisi tozlu ve sessizdi. Yerde samanlar, köşede kırık bir fener vardı.\n\n" +
    "Birden yukarıdaki kirişlerden bir ses geldi.\n" +
    "Yusuf başını kaldırdı. Eski bir teneke kutu sallanıyordu.\n\n" +
    "a - Kutuyu almak için merdivene çık\n" +
    "b - Ahırın arka kapısından dışarı çık\n" +
    "c - Feneri alıp içeriye daha dikkatli bak"
  );

  return step2("ahir", answer);
}

function orman() {
  const answer = secimAl(
    "Yusuf kestirme olduğunu düşündüğü orman patikasına girdi.\n" +
    "Ağaçlar uzadıkça yol daraldı. Rüzgar yaprakları hışırdatıyordu.\n\n" +
    "Bir süre sonra yol ikiye ayrıldı.\n" +
    "Sol tarafta kuş sesleri duyuluyordu. Sağ tarafta ise yerde eski tekerlek izleri vardı.\n\n" +
    "a - Sol yoldan git\n" +
    "b - Sağ yoldaki tekerlek izlerini takip et\n" +
    "c - Geri dön"
  );

  return step2("orman", answer);
}

function step2(yol, secim) {
  if (yol === "cesme") {
    if (secim === "a") {
      return ahir();
    } else if (secim === "b") {
      alert(
        "Yusuf çeşmenin taşlarını tek tek yokladı.\n\n" +
        "Taşlardan birinin altında küçük bir not buldu:\n\n" +
        "\"Anahtar kapının yanında değil, geçmişin saklandığı yerde.\""
      );
      return step3("not");
    } else if (secim === "c") {
      return orman();
    }
  }

  if (yol === "ahir") {
    if (secim === "a") {
      alert(
        "Yusuf merdivene çıktı ama eski basamak kırıldı.\n\n" +
        "Kutuyu alamadan aşağı inmek zorunda kaldı. Şimdilik en güvenlisi geri dönmekti."
      );
      return step1();
    } else if (secim === "b") {
      alert(
        "Yusuf ahırın arka kapısından çıktı.\n\n" +
        "Kapının dışında eski traktör yolunu gördü. Yol doğrudan çiftlik evinin arkasındaki ceviz ağacına gidiyordu."
      );
      return step3("traktor");
    } else if (secim === "c") {
      alert(
        "Yusuf feneri aldı ve ahırın içini dikkatlice aydınlattı.\n\n" +
        "Duvarda dedesinin eski el yazısıyla çizilmiş küçük bir harita vardı.\n" +
        "Haritada ceviz ağacının altı işaretlenmişti."
      );
      return step3("harita");
    }
  }

  if (yol === "orman") {
    if (secim === "a") {
      alert(
        "Yusuf sol yoldan ilerledi.\n\n" +
        "Kuş sesleri onu eski bir kulübeye götürdü. Kulübenin kapısında dedesinin adı kazılıydı."
      );
      return step3("kulube");
    } else if (secim === "b") {
      alert(
        "Yusuf tekerlek izlerini takip etti ama izler bataklık gibi çamurlu bir yere çıktı.\n\n" +
        "Ayakkabıları çamura saplandı. Zor bela kurtulup başa dönmek zorunda kaldı."
      );
      return step1();
    } else if (secim === "c") {
      return step1();
    }
  }

  alert("Geçersiz seçim. Sadece a, b veya c yaz.");
  return step1();
}

function step3(ipucu) {
  let metin = "";

  if (ipucu === "not") {
    metin =
      "Yusuf nottaki cümleyi düşündü: \"Geçmişin saklandığı yer...\"\n\n" +
      "Dedesinin eskiden bütün anılarını çiftlik evinin arkasındaki ceviz ağacının altında sakladığını hatırladı.";
  } else if (ipucu === "traktor") {
    metin =
      "Traktör yolu Yusuf'u çiftlik evinin arkasına kadar getirdi.\n\n" +
      "Yolun sonunda büyük ve yaşlı bir ceviz ağacı vardı.";
  } else if (ipucu === "harita") {
    metin =
      "Haritadaki işaret Yusuf'u çiftlik evinin arkasındaki ceviz ağacına yönlendirdi.\n\n" +
      "Ağacın dibindeki toprak diğer yerlere göre daha yumuşaktı.";
  } else if (ipucu === "kulube") {
    metin =
      "Kulübenin içinde eski bir fotoğraf buldu.\n\n" +
      "Fotoğrafta dedesi, çiftlik evinin arkasındaki ceviz ağacının yanında duruyordu. Fotoğrafın arkasında şunlar yazıyordu:\n\n" +
      "\"Anahtar her zaman köklerin altında bekler.\"";
  }

  const answer = secimAl(
    metin + "\n\n" +
    "Yusuf ceviz ağacının yanına geldi.\n" +
    "Ağacın dibinde üç şey dikkatini çekti:\n\n" +
    "a - Yumuşak toprağı kaz\n" +
    "b - Ağacın kovuğuna bak\n" +
    "c - Çiftlik kapısına geri dön"
  );

  if (answer === "a") {
    alert(
      "Yusuf toprağı elleriyle kazmaya başladı.\n\n" +
      "Birkaç dakika sonra parmakları soğuk bir metale değdi.\n" +
      "Toprağın içinde küçük paslı bir kutu vardı.\n\n" +
      "Kutunun içinden eski demir anahtar çıktı!"
    );
    return finalBolum("anahtar");
  } else if (answer === "b") {
    alert(
      "Yusuf ağacın kovuğuna baktı.\n\n" +
      "Kovuğun içinde dedesinden kalma küçük bir mektup buldu:\n\n" +
      "\"Anahtar toprağın altında, ama kapıyı açacak olan şey cesaretindir.\""
    );
    return step3("harita");
  } else if (answer === "c") {
    alert(
      "Yusuf kapıya geri döndü ama anahtar olmadan kapı açılmadı.\n\n" +
      "Bir ipucunu kaçırdığını fark etti."
    );
    return step1();
  } else {
    alert("Geçersiz seçim. Sadece a, b veya c yaz.");
    return step3(ipucu);
  }
}

function finalBolum() {
  const answer = secimAl(
    "Yusuf anahtarı alıp çiftlik evinin kapısına döndü.\n\n" +
    "Anahtar kilide tam oturdu. Kapı ağır ağır açıldı.\n" +
    "İçeride eski mobilyalar, tozlu raflar ve duvarda büyük bir aile fotoğrafı vardı.\n\n" +
    "Masanın üzerinde dedesinden kalma son bir not duruyordu.\n\n" +
    "a - Notu oku\n" +
    "b - Önce evi gez\n" +
    "c - Anahtarı masaya bırakıp dışarı çık"
  );

  if (answer === "a") {
    alert(
      "Yusuf notu açtı:\n\n" +
      "\"Bu ev sadece taş ve tahtadan ibaret değil. Ailemizin hatırası burada saklı. " +
      "Onu bulan kişi, geçmişini de bulur.\"\n\n" +
      "Yusuf o gece çiftlik evinde kaldı ve dedesinin sakladığı eski günlükleri okumaya başladı.\n\n" +
      "İYİ SON: Yusuf hem anahtarı hem de ailesinin sırrını buldu."
    );
  } else if (answer === "b") {
    alert(
      "Yusuf evi gezerken tavan arasında eski bir sandık buldu.\n\n" +
      "Sandığın içinde mektuplar, fotoğraflar ve dedesinin gençliğinde çizdiği çiftlik planları vardı.\n\n" +
      "GİZLİ SON: Yusuf çiftliğin eski hikayesini keşfetti."
    );
  } else if (answer === "c") {
    alert(
      "Yusuf anahtarı masaya bıraktı ve dışarı çıktı.\n\n" +
      "Kapı arkasından sessizce kapandı. Ama bu kez Yusuf biliyordu: " +
      "Geri döndüğünde artık nereden başlayacağını biliyordu.\n\n" +
      "AÇIK SON: Hikaye devam edebilir."
    );
  } else {
    alert("Geçersiz seçim. Sadece a, b veya c yaz.");
    return finalBolum();
  }
}

main();

     
     
     
     
     

