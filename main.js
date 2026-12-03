$(document).ready(function () {
    let tabwydatki = [];
    let tabprzychody = [];
    let wszystko = [];
    let deafultfiltr = "Brak"
    let typoperacjifiltr = "Brak"
    let eidtion = false
    let editiontab = 1
    let editi = 0

    function aktualizujPodsumowanie() {
        let sumaWydatkow = tabwydatki.reduce((suma, element) => suma + element.kwota, 0);
        let sumaPrzychodow = tabprzychody.reduce((suma, element) => suma + element.kwota, 0);
        let bilans = sumaPrzychodow - sumaWydatkow;

        wszystko = [];

        for (let i = 0; i < tabwydatki.length; i++) {
            wszystko[i] = tabwydatki[i];
        }

        for (let i = 0; i < tabprzychody.length; i++) {
            wszystko[i + tabwydatki.length] = tabprzychody[i];
        }

        $("#suma-wydatki").text(sumaWydatkow.toFixed(2) + " PLN");
        $("#suma-przychody").text(sumaPrzychodow.toFixed(2) + " PLN");

        let poleBilans = $("#suma-bilans");
        poleBilans.text(bilans.toFixed(2) + " PLN");

        poleBilans.removeClass("text-success text-danger");
        if (bilans > 0) {
            poleBilans.addClass("text-success");
        } else if (bilans < 0) {
            poleBilans.addClass("text-danger");
        }

        tabela();
        kategoria();
    }

    function zapis() {
        localStorage.setItem("wszystko", JSON.stringify(wszystko));
    }

    function wczytaj() {
        let zapisdane = localStorage.getItem("wszystko");

        if (zapisdane) {
            let wczytane = JSON.parse(zapisdane);
            wczytane.forEach(function (element) {
                if (element.typ == "1") {
                    tabprzychody.push(element);
                } else {
                    tabwydatki.push(element);
                }
            });
        }
        aktualizujPodsumowanie();
    }

    $("#typoperacji").on("change", function () {
        if ($(this).val() == "1") {
            $("#kategoria").prop("disabled", true).hide();
        } else {
            $("#kategoria").prop("disabled", false).show();
        }
    });

    $("#form1").submit(function (e) {
        e.preventDefault();

        let opisOperacji = $("#opis").val();
        let kwotaOperacji = Number($("#ilosc").val());
        let typOperacji = $("#typoperacji").val();
        let kategoriaOperacji = $("#kategoria").val();
        if (typOperacji == 1) {
            kategoriaOperacji = "----- Przychód -----"
        }

        if (opisOperacji.trim() == "") {
            opisOperacji = "Brak"
        }

        if (isNaN(kwotaOperacji) || kwotaOperacji <= 0) {
            alert("Podaj poprawną kwotę większą od zera.");
            return;
        }

        let id = Date.now();

        let wpis = {
            typ: typOperacji,
            kategoria: kategoriaOperacji,
            opis: opisOperacji,
            kwota: kwotaOperacji,
            id: id
        };

        if (typOperacji == "1") {
            tabprzychody.push(wpis);
        } else {
            tabwydatki.push(wpis);
        }

        if (eidtion) {
            if (editiontab == 1) {
                tabwydatki.splice(editi, 1);
            } else if (editiontab == 2) {
                tabprzychody.splice(editi, 1);
            }
            $("#dodaj").text("Dodaj");
            eidtion = false
        }

        aktualizujPodsumowanie();
        zapis();

        $("#opis").val("");
        $("#ilosc").val("");
    });


    $('#filtrykategoria').on("change", function () {
        deafultfiltr = $('#filtrykategoria').val()

        aktualizujPodsumowanie();
        zapis();
    });

    $('#typoperacjifiltr').on("change", function () {
        typoperacjifiltr = $('#typoperacjifiltr').val()

        aktualizujPodsumowanie();
        zapis();
    });

    function tabela() {
        $("#tabela tbody").empty();

        if (deafultfiltr == "Brak") {
            if (typoperacjifiltr == "Brak") {
                wszystko.forEach(function (element) {
                    if (element.typ == "1") {
                        $("#tabela tbody").append(`<tr>
                    <td>Dochód</td>
                    <td>${element.opis}</td>
                    <td style="color:green">${element.kwota}</td>
                    <td>${element.kategoria}</td>
                    <td>
                        <button class="btn btn-sm btn-primary" id="edit-${element.id}">Edytuj</button>
                        <button class="btn btn-sm btn-primary" id="usun-${element.id}">Usuń</button>
                    </td>
                </tr>`);
                    } else {
                        $("#tabela tbody").append(`<tr>
                    <td>Wydatek</td>
                    <td>${element.opis}</td>
                    <td style="color:red">${element.kwota}</td>
                    <td>${element.kategoria}</td>
                    <td>
                        <button class="btn btn-sm btn-primary" id="edit-${element.id}">Edytuj</button>
                        <button class="btn btn-sm btn-primary" id="usun-${element.id}">Usuń</button>
                    </td>
                </tr>`);
                    }
                });
            } else {
                wszystko.forEach(function (element) {
                    if (typoperacjifiltr == element.typ) {
                        if (element.typ == "1") {
                            $("#tabela tbody").append(`<tr>
                    <td>Dochód</td>
                    <td>${element.opis}</td>
                    <td style="color:green">${element.kwota}</td>
                    <td>${element.kategoria}</td>
                    <td>
                        <button class="btn btn-sm btn-primary" id="edit-${element.id}">Edytuj</button>
                        <button class="btn btn-sm btn-primary" id="usun-${element.id}">Usuń</button>
                    </td>
                </tr>`);
                        } else {
                            $("#tabela tbody").append(`<tr>
                    <td>Wydatek</td>
                    <td>${element.opis}</td>
                    <td style="color:red">${element.kwota}</td>
                    <td>${element.kategoria}</td>
                    <td>
                        <button class="btn btn-sm btn-primary" id="edit-${element.id}">Edytuj</button>
                        <button class="btn btn-sm btn-primary" id="usun-${element.id}">Usuń</button>
                    </td>
                </tr>`);
                        }
                    }

                });
            }
        } else {
            if (typoperacjifiltr == "Brak") {
                wszystko.forEach(function (element) {
                    if (deafultfiltr == element.kategoria) {
                        if (element.typ == "1") {
                            $("#tabela tbody").append(`<tr>
                    <td>Dochód</td>
                    <td>${element.opis}</td>
                    <td style="color:green">${element.kwota}</td>
                    <td>${element.kategoria}</td>
                    <td>
                        <button class="btn btn-sm btn-primary" id="edit-${element.id}">Edytuj</button>
                        <button class="btn btn-sm btn-primary" id="usun-${element.id}">Usuń</button>
                    </td>
                </tr>`);
                        } else {
                            $("#tabela tbody").append(`<tr>
                    <td>Wydatek</td>
                    <td>${element.opis}</td>
                    <td style="color:red">${element.kwota}</td>
                    <td>${element.kategoria}</td>
                    <td>
                        <button class="btn btn-sm btn-primary" id="edit-${element.id}">Edytuj</button>
                        <button class="btn btn-sm btn-primary" id="usun-${element.id}">Usuń</button>
                    </td>
                </tr>`);
                        }
                    }
                });
            } else {
                wszystko.forEach(function (element) {
                    if (typoperacjifiltr == element.typ && deafultfiltr == element.kategoria) {
                        if (element.typ == "1") {
                            $("#tabela tbody").append(`<tr>
                    <td>Dochód</td>
                    <td>${element.opis}</td>
                    <td style="color:green">${element.kwota}</td>
                    <td>${element.kategoria}</td>
                    <td>
                        <button class="btn btn-sm btn-primary" id="edit-${element.id}">Edytuj</button>
                        <button class="btn btn-sm btn-primary" id="usun-${element.id}">Usuń</button>
                    </td>
                </tr>`);
                        } else {
                            $("#tabela tbody").append(`<tr>
                    <td>Wydatek</td>
                    <td>${element.opis}</td>
                    <td style="color:red">${element.kwota}</td>
                    <td>${element.kategoria}</td>
                    <td>
                        <button class="btn btn-sm btn-primary" id="edit-${element.id}">Edytuj</button>
                        <button class="btn btn-sm btn-primary" id="usun-${element.id}">Usuń</button>
                    </td>
                </tr>`);
                        }
                    }
                });
            }
        }
    }

    $("#tabela").on("click", "[id^='usun-']", function () {
        let idprzyciskausun = $(this).attr("id").replace("usun-", "");

        for (let i = 0; i < tabwydatki.length; i++) {
            if (tabwydatki[i].id == idprzyciskausun) {
                tabwydatki.splice(i, 1);
            }
        }

        for (let i = 0; i < tabprzychody.length; i++) {
            if (tabprzychody[i].id == idprzyciskausun) {
                tabprzychody.splice(i, 1);
            }
        }

        $(this).closest("tr").remove();

        aktualizujPodsumowanie();
        zapis();
    });

    $("#tabela").on("click", "[id^='edit-']", function () {
        let idprzyciskaedit = $(this).attr("id").replace("edit-", "");

        let kwotaeidt = 0
        let opisedit = 0
        let rodzajedit = 0
        let kategoriaedit = 0


        for (let i = 0; i < tabwydatki.length; i++) {
            if (tabwydatki[i].id == idprzyciskaedit) {
                kwotaeidt = tabwydatki[i].kwota
                opisedit = tabwydatki[i].opis
                rodzajedit = tabwydatki[i].typ
                kategoriaedit = tabwydatki[i].kategoria
                eidtion = true
                editi = i
                editiontab = 1

                $("#opis").val(opisedit);
                $("#ilosc").val(kwotaeidt);
                $("#typoperacji").val(rodzajedit);
                $("#kategoria").val(kategoriaedit);
            }
        }


        for (let i = 0; i < tabprzychody.length; i++) {
            if (tabprzychody[i].id == idprzyciskaedit) {
                kwotaeidt = tabprzychody[i].kwota
                opisedit = tabprzychody[i].opis
                rodzajedit = tabprzychody[i].typ
                kategoriaedit = tabprzychody[i].kategoria
                eidtion = true
                editi = i
                editiontab = 2

                $("#opis").val(opisedit);
                $("#ilosc").val(kwotaeidt);
                $("#typoperacji").val(rodzajedit);
                $("#kategoria").val(kategoriaedit);
            }
        }


        $(document).scrollTop(0);
        $("#dodaj").text("Edytuj");
        aktualizujPodsumowanie();
        zapis();

    });

    function kategoria() {
        $("#zestawienie-kategorii").empty();

        let sumaWszystkich = 0;
        for (let i = 0; i < tabwydatki.length; i++) {
            sumaWszystkich = sumaWszystkich + tabwydatki[i].kwota;
        }

        if (sumaWszystkich == 0) {
            $("#zestawienie-kategorii").append("<p>Brak wydatków</p>");
            return;
        }

        let nazwyKategorii = [];
        for (let i = 0; i < tabwydatki.length; i++) {
            let obecnaKat = tabwydatki[i].kategoria;
            if (nazwyKategorii.includes(obecnaKat) == false) {
                nazwyKategorii.push(obecnaKat);
            }
        }

        for (let i = 0; i < nazwyKategorii.length; i++) {
            let nazwa = nazwyKategorii[i];
            let sumaDlaKategorii = 0;

            for (let j = 0; j < tabwydatki.length; j++) {
                if (tabwydatki[j].kategoria == nazwa) {
                    sumaDlaKategorii = sumaDlaKategorii + tabwydatki[j].kwota;
                }
            }

            let procent = ((sumaDlaKategorii / sumaWszystkich) * 100).toFixed(2);

            $("#zestawienie-kategorii").append(`
            <div style="margin-bottom: 15px;">
                <p style="margin-bottom: 5px;">
                    ${nazwa}: ${procent} %
                </p>
                <div style="width: 100%; background-color: #e0e0e0; height: 20px; border-radius: 5px; overflow: hidden;">
                    <div style="width: ${procent}%; min-width: 3px; background-color: #dc3545; height: 20px; border-radius: 5px;"></div>
                </div>
            </div>
        `);
        }
    }

    $('#tabelasorotwanie').on("change", function () {

        if ($('#tabelasorotwanie').val() == 1) {
            wszystko.sort(function (a, b) {
                if (a.kwota > b.kwota) return 1;
                if (a.kwota < b.kwota) return -1;
                return 0;
            });
        } else if ($('#tabelasorotwanie').val() == 2) {
            wszystko.sort(function (a, b) {
                if (a.kwota < b.kwota) return 1;
                if (a.kwota > b.kwota) return -1;
                return 0;
            });
        }

        tabela();
    });

    wczytaj();
});
