$(document).ready(function () {
    let tabwydatki = [];
    let tabprzychody = [];
    let wszystko = [];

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

    $("#form1").submit(function (e) {
        e.preventDefault();

        let opisOperacji = $("#opis").val();
        let kwotaOperacji = Number($("#ilosc").val());
        let typOperacji = $("#typoperacji").val();

        if (isNaN(kwotaOperacji) || kwotaOperacji <= 0) {
            alert("Podaj poprawną kwotę większą od zera.");
            return;
        }

        let id = Date.now();

        let wpis = {
            typ: typOperacji,
            opis: opisOperacji,
            kwota: kwotaOperacji,
            id: id
        };

        if (typOperacji == "1") {
            tabprzychody.push(wpis);
        } else {
            tabwydatki.push(wpis);
        }

        aktualizujPodsumowanie();
        zapis();

        $("#opis").val("");
        $("#ilosc").val("");
    });

    function tabela() {
        $("#tabela").empty();

        wszystko.forEach(function (element) {
            if (element.typ == "1") {
                $("#tabela").append(`<tr>
                    <td>Dochód</td>
                    <td style="color:green">${element.kwota}</td>
                    <td>${element.opis}</td>
                    <td>
                        <button class="btn btn-sm btn-primary" id="edit-${element.id}">Edytuj</button>
                        <button class="btn btn-sm btn-primary" id="usun-${element.id}">Usuń</button>
                    </td>
                </tr>`);
            } else {
                $("#tabela").append(`<tr>
                    <td>Wydatek</td>
                    <td style="color:red">${element.kwota}</td>
                    <td>${element.opis}</td>
                    <td>
                        <button class="btn btn-sm btn-primary" id="edit-${element.id}">Edytuj</button>
                        <button class="btn btn-sm btn-primary" id="usun-${element.id}">Usuń</button>
                    </td>
                </tr>`);
            }
        });
    }

    function tabela() {
        $("#tabela tbody").empty();

        wszystko.forEach(function (element) {
            if (element.typ == "1") {
                $("#tabela tbody").append(`<tr>
                    <td>Dochód</td>
                    <td style="color:green">${element.kwota}</td>
                    <td>${element.opis}</td>
                    <td>
                        <button class="btn btn-sm btn-primary" id="edit-${element.id}">Edytuj</button>
                        <button class="btn btn-sm btn-primary" id="usun-${element.id}">Usuń</button>
                    </td>
                </tr>`);
            } else {
                $("#tabela tbody").append(`<tr>
                    <td>Wydatek</td>
                    <td style="color:red">${element.kwota}</td>
                    <td>${element.opis}</td>
                    <td>
                        <button class="btn btn-sm btn-primary" id="edit-${element.id}">Edytuj</button>
                        <button class="btn btn-sm btn-primary" id="usun-${element.id}">Usuń</button>
                    </td>
                </tr>`);
            }
        });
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
