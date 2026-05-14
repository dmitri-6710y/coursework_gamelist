(function () {
    let button = document.querySelector("header .open-close-button");
    let open = document.querySelector("header .open-close-button .open");
    let close = document.querySelector("header .open-close-button .close");
    let navbar = document.querySelector("header .mobile-nav");
    let toggled = false;

    let buyButtons = document.querySelectorAll(".buy.button");

    button.addEventListener("click", () => {
        //svg.style.transformOrigin = "bottom center";
        //svg.style.transition = ".4s ease-in 0.1s;";
        //
        //
        if (toggled) {
            setTimeout(function () {
                open.classList.add("animate-burger-button-in");
                open.classList.remove("animate-burger-button-out");
            }, 10);

            close.classList.add("animate-close-button-out");
            close.classList.remove("animate-close-button-in");

            //close.style.visibility = "hidden";
            //setTimeout(function () {
            //    open.style.visibility = "visible";
            //}, 150);
            toggled = !toggled;
        } else {
            open.classList.add("animate-burger-button-out");
            open.classList.remove("animate-burger-button-in");

            setTimeout(function () {
                close.classList.add("animate-close-button-in");
                close.classList.remove("animate-close-button-out");
                toggled = !toggled;
            }, 10);

            //open.style.visibility = "hidden";
            //setTimeout(function () {
            //    close.style.visibility = "visible";
            //}, 150);
        }

        setTimeout(function () {
            navbar.style.transition = "";
            toggled
                ? (navbar.style.transform = "translate(0, 205px)")
                : (navbar.style.transform = "translate(0, 0px)");
            if (toggled) {
                setTimeout(function () {
                    navbar.classList.toggle("active");
                }, 400);
            } else {
                navbar.classList.toggle("active");
            }
        }, 10);
        //svg.style.animation = "switch-button, .5s";
        //console.log(toggled);
        //!toggled
        //    ? (svg.style.animation = "switch-button, .5s")
        //    : (svg.style.transform = "rotate(0deg) translate(0%, 0%)");
    });

    //buyButtons.forEach(function (i) {
    //    console.log(i);
    //    buyButton.addEventListener("click", function  {
    //        //location.href = "./payment.html";
    //    });
    //});
    Array.prototype.forEach.call(buyButtons, (item) => {
        item.addEventListener("click", (event) => {
            event.preventDefault();
            location.href = "payment.html";
        });
    });
})();
