(function () {
  var form = document.getElementById("alerts-form");
  var thanks = document.getElementById("alerts-thanks");
  var error = document.getElementById("form-error");
  var consent = document.getElementById("sms-consent");
  if (!form || !thanks || !consent) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    error.hidden = true;
    error.textContent = "";
    consent.setCustomValidity("");

    var name = document.getElementById("full-name");
    var phone = document.getElementById("mobile-number");
    if (!name.value.trim() || !phone.value.trim()) {
      error.hidden = false;
      error.textContent = "Enter your full name and mobile number to continue.";
      form.reportValidity();
      return;
    }
    if (!consent.checked) {
      consent.setCustomValidity("Check the box to agree to receive UnitFlow Alerts text messages.");
      consent.reportValidity();
      error.hidden = false;
      error.textContent = "Consent is required to opt in. The checkbox must be checked by you.";
      return;
    }

    form.hidden = true;
    thanks.hidden = false;
    thanks.focus();
  });

  consent.addEventListener("change", function () {
    consent.setCustomValidity("");
    if (consent.checked) {
      error.hidden = true;
      error.textContent = "";
    }
  });
})();
