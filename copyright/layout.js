/* The Timeline — Shared Copyright Layout */

const timelineRoot = "/thetimeline/";

document.addEventListener("DOMContentLoaded", () => {

  const header = document.querySelector("header");

  if (header) {
    header.innerHTML = `
      <small>BIBLICAL & ANCIENT WORLD HISTORY · V3.6.8</small>
      <h1>The Timeline - ยุคสมัยในพระคัมภีร์</h1>
      <div>หอสมุดประวัติศาสตร์ · ฉบับทดลอง</div>
    `;
  }

  const main = document.querySelector("main");

  if (main) {

    const breadcrumb = main.querySelector(".breadcrumb");

    if (breadcrumb) {
      breadcrumb.remove();
    }

    main.insertAdjacentHTML("afterbegin", `
      <nav aria-label="เมนูหลัก">
        <a href="${timelineRoot}">หน้าหลัก</a>
        <a href="${timelineRoot}#compare">เปรียบเทียบไทม์ไลน์</a>
        <a href="${timelineRoot}about/">เกี่ยวกับโครงการและผู้จัดทำ</a>
        <a href="${timelineRoot}copyright/">เกี่ยวกับลิขสิทธิ์</a>
        <a href="${timelineRoot}#contact">ติดต่อคณะผู้จัดทำ</a>
      </nav>
    `);

  }

  const footer = document.querySelector("footer");

  if (footer) {
    footer.innerHTML = `
      ฉบับร่างเพื่อการตรวจสอบทางวิชาการ · ผู้จัดทำตารางต้นฉบับ: ผป. บุญศรี กฤษณกาญจน์<br>
      อนุเคราะห์ข้อมูลโดย: คุณศุภพงศ์ กฤษณกาญจน์<br>
      หัวหน้าโครงการ: ณัฐเสกข์ นาคสิทธิ์
    `;
  }

});
