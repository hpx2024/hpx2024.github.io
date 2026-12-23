// 在引号中填写愿意公开的联系方式，留空的项目不会显示。保存后刷新页面。
// 邮箱填写完整地址，个人主页粘贴以 https:// 开头的完整链接。
const profileContacts = {
  cityZh: "新加坡",
  cityEn: "Singapore",
  email: "huangpx0503@gmail.com",
  github: "https://github.com/hpx2024",
  scholar: "",
  orcid: "",
  linkedin: ""
};

(() => {
  const row = document.querySelector('.contacts');
  for (const item of row.querySelectorAll('[data-contact]')) {
    const key = item.dataset.contact;
    if (key === 'location') {
      const zh = profileContacts.cityZh.trim();
      const en = profileContacts.cityEn.trim();
      if (!zh && !en) continue;
      item.querySelector('.zh').textContent = zh || en;
      item.querySelector('.en').textContent = en || zh;
    } else {
      const value = profileContacts[key].trim();
      if (!value) continue;
      if (key === 'email') {
        if (!/^[^\s@?#]+@[^\s@?#]+$/.test(value)) continue;
        item.href = 'mailto:' + value;
        item.title = value;
      } else {
        try {
          const url = new URL(value);
          if (url.protocol !== 'https:') continue;
          item.href = url.href;
        } catch (_) { continue; }
      }
    }
    item.hidden = false;
    row.hidden = false;
  }
})();
