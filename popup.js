document.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("downloadBtn");

    btn.addEventListener("click", () => {
        chrome.cookies.getAll({}, (cookies) => {
            let groupedCookies = {};

            cookies.forEach(cookie => {
                let domain = cookie.domain.replace(/^\./, "");

                if (!groupedCookies[domain]) {
                    groupedCookies[domain] = [];
                }

                groupedCookies[domain].push(
                    `${cookie.name}=${cookie.value}`
                );
            });

            let output = "";

            for (let site in groupedCookies) {
                output += `Website:${site}\n`;

                groupedCookies[site].forEach(cookieData => {
                    output += `Cookie:${cookieData}\n`;
                });

                output += "\n";
            }

            const blob = new Blob([output], {
                type: "text/plain"
            });

            const url = URL.createObjectURL(blob);

            chrome.downloads.download({
                url: url,
                filename: "all_cookies.txt",
                saveAs: true
            });
        });
    });
});