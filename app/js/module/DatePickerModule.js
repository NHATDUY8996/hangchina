export default function datePickerModule() {
    const inputDates = $(".ip-date");
    if (inputDates) {
        inputDates.each(function () {
            $(this).daterangepicker({
                singleDatePicker: true,
                maxYear: 2026,
                maxDate: moment(),
                autoUpdateInput: false,
                autoApply: true,
                locale: {
                    format: "DD/MM/YYYY",
                },
            });

            // Ghi đè sự kiện `apply` để cập nhật input khi người dùng chọn ngày
            $(this).on("apply.daterangepicker", function (ev, picker) {
                $(this).val(picker.startDate.format("DD/MM/YYYY"));
            });

            // Ghi đè sự kiện `cancel` để xóa giá trị khi người dùng hủy chọn ngày
            $(this).on("cancel.daterangepicker", function (ev, picker) {
                $(this).val("");
            });
        });
    }

    $(".ip-time").daterangepicker({
        timePicker: true,
        timePicker24Hour: true,
        timePickerIncrement: 1,
        singleDatePicker: true,
        autoApply: true,
        locale: {
            format: "HH:mm",
        },
    });

    $(".ip-time").on("show.daterangepicker", function (ev, picker) {
        $(".daterangepicker .drp-calendar.left .calendar-table").hide();
    });

    $(".ip-time").on("hide.daterangepicker", function (ev, picker) {
        $(".daterangepicker .drp-calendar.left .calendar-table").show();
    });
}
