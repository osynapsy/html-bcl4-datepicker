BclDatePicker = {
    init: function() {
        $('.date-picker').each(function() {            
            BclDatePicker.initComponent(this);
        });
        $('body').on('dp.change', '.datepicker-change', function() {
            if ($(this).hasClass('change-execute')) {
                Osynapsy.action.execute(this);
            }
            $(this).trigger('change');
        });
    },

    initComponent: function(self) {        
        let $self = $(self);
        let opt = {
            format: $self.data('format'),
            useCurrent: false
        };

        // Gestione unificata per minDate e maxDate
        ['min', 'max'].forEach(type => {
            let val = $self.data(type);
            if (!val) return;

            let key = type + 'Date';
            if (val.startsWith('#')) {
                $(val).on("dp.change", e => $self.data("DateTimePicker")?.[key](e.date));
            } else {
                opt[key] = new Date(val);
            }
        });

        // Gestione date disabilitate
        let disabledData = $self.data('disabled-dates') || $self.data('disabled');
        if (disabledData) {
            let list = BclDatePicker.parseDisabledDates(disabledData);
            if (list.length) {
                opt.disabledDates = list; // Tempus Dominus v4/v5
                //opt.restrictions = { disabledDates: list }; // Tempus Dominus v6
            }
        }

        $self.datetimepicker(opt);
    },
     // Trasforma data-disabled / data-disabled-dates in un array di oggetti Date
    parseDisabledDates: function(data) {        
        if (!data) return [];
        let ranges = typeof data === 'string' ? (JSON.parse(data || '[]')) : data;
        let dates = [];

        ranges.forEach(item => {
            if (!Array.isArray(item) || !item.length) return;
            let start = new Date(item[0]);
            let end = item[1] ? new Date(item[1]) : start;

            for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
                dates.push(new Date(d));
            }
        });
        return dates;
    }
};

if (window.Osynapsy) {
    Osynapsy.plugin.register('BclDatePicker', () => BclDatePicker.init());
}