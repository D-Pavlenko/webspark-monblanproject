const inputFrom = document.getElementById("dp-from");
const inputTo = document.getElementById("dp-to");
const clearFrom = document.getElementById("clear-from");
const clearTo = document.getElementById("clear-to");
const iconFrom = document.getElementById("icon-from");
const iconTo = document.getElementById("icon-to");

function updateClearButton(input, clearBtn) {
  if (input.value.length > 0) {
    clearBtn.classList.add("visible");
  } else {
    clearBtn.classList.remove("visible");
  }
}

const fpFrom = flatpickr(inputFrom, {
  dateFormat: "d_m_Y",
  locale: { firstDayOfWeek: 1 },
  disableMobile: true,
  onChange: function (selectedDates) {
    updateClearButton(inputFrom, clearFrom);
    if (selectedDates[0]) {
      fpTo.set("minDate", selectedDates[0]);
    }
  },
});

const fpTo = flatpickr(inputTo, {
  dateFormat: "d_m_Y",
  locale: { firstDayOfWeek: 1 },
  disableMobile: true,
  onChange: function (selectedDates) {
    updateClearButton(inputTo, clearTo);
    if (selectedDates[0]) {
      fpFrom.set("maxDate", selectedDates[0]);
    }
  },
});

iconFrom.addEventListener("click", function () {
  fpFrom.toggle();
});

iconTo.addEventListener("click", function () {
  fpTo.toggle();
});

clearFrom.addEventListener("click", function () {
  fpFrom.clear();
  fpTo.set("minDate", null);
  updateClearButton(inputFrom, clearFrom);
});

clearTo.addEventListener("click", function () {
  fpTo.clear();
  fpFrom.set("maxDate", null);
  updateClearButton(inputTo, clearTo);
});
