document.addEventListener("DOMContentLoaded", () => {

  // --------------------------
  // ハッシュタグをクリックでコピー
  // --------------------------

  document.querySelectorAll(".tag-card code").forEach(tag => {

    tag.style.cursor = "pointer";

    tag.title = "クリックでコピー";

    tag.addEventListener("click", async () => {

      try{

        await navigator.clipboard.writeText(tag.textContent);

        const original = tag.textContent;

        tag.textContent = "✓ コピーしました";

        setTimeout(()=>{

          tag.textContent = original;

        },1500);

      }catch(e){

        console.error(e);

      }

    });

  });

  // --------------------------
  // ふわっと表示
  // --------------------------

  const items = document.querySelectorAll(
    ".guide-section,.tag-card,.guide-card,.thanks"
  );

  const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

      if(entry.isIntersecting){

        entry.target.classList.add("show");

      }

    });

  },{
    threshold:0.15
  });

  items.forEach(item=>observer.observe(item));

});