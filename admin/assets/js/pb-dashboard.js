(function ($) {
    $(function () {
        var $document = $(document),
            $deactivationPopUp = $(".pb-deactivation-popup");

        if ($deactivationPopUp.length < 1) return;

        var $deactivateLink = $(),
            // True from the moment feedback is submitted: it is sent once, whatever is clicked meanwhile.
            submitting = false;

        function closePopUp() {
            $deactivationPopUp.addClass("hidden");
            $deactivateLink.trigger("focus");
        }

        $(document).on(
            "click",
            'tr[data-slug="premium-blocks-for-gutenberg"] .deactivate a',
            function (event) {
                event.preventDefault();

                $deactivateLink = $(this);

                if (submitting) {
                    $deactivationPopUp.removeClass("hidden");
                    return;
                }

                // Every opening starts from an empty form: nothing typed earlier is kept.
                $deactivationPopUp
                    .find("textarea[name], input[name='email']")
                    .val("");
                $deactivationPopUp
                    .find('input[name="feedback"]')
                    .prop("checked", false);
                $deactivationPopUp.find("[data-feedback]").addClass("hidden");
                $deactivationPopUp
                    .find('button[data-action="submit"]')
                    .prop("disabled", true);
                $deactivationPopUp
                    .find('button[data-action="skip"]')
                    .prop("disabled", false);

                $deactivationPopUp.removeClass("hidden");
                $deactivationPopUp.find(".overlay").trigger("focus");
            },
        );

        // The close button, or a click on the dark area around the form.
        $document.on("click", ".pb-deactivation-popup .close", closePopUp);
        $document.on("click", ".pb-deactivation-popup", function (event) {
            if (this === event.target) {
                closePopUp();
            }
        });

        $document.on(
            "change",
            '.pb-deactivation-popup input[name][type="radio"]',
            function () {
                var $this = $(this);

                var value = $this.val(),
                    name = $this.attr("name");

                value =
                    typeof value === "string" && value !== ""
                        ? value
                        : undefined;
                name =
                    typeof name === "string" && name !== "" ? name : undefined;

                if (value === undefined || name === undefined) {
                    return;
                }

                var $targetedMessage = $(
                        "p[data-" + name + '="' + value + '"]',
                    ),
                    $relatedSections = $this
                        .parents(".body")
                        .find("section[data-" + name + "]"),
                    $relatedMessages = $this
                        .parents(".body")
                        .find(
                            "p[data-" +
                                name +
                                "]:not(p[data-" +
                                name +
                                '="' +
                                value +
                                '"])',
                        );

                $relatedMessages.addClass("hidden");
                $targetedMessage.removeClass("hidden");
                $relatedSections.removeClass("hidden");

                // A reason is chosen: the feedback can be submitted.
                $deactivationPopUp
                    .find('button[data-action="submit"]')
                    .prop("disabled", submitting);
            },
        );

        // Escape closes the form. Enter never submits it: in the comment box it starts a new line.
        $document.on("keyup", ".pb-deactivation-popup", function (event) {
            if (event.key === "Escape") {
                event.preventDefault();
                event.stopPropagation();
                closePopUp();
            }
        });

        function deactivate() {
            var deactivateUrl = $(
                'tr[data-slug="premium-blocks-for-gutenberg"] .deactivate a',
            ).attr("href");

            if (typeof deactivateUrl === "string" && deactivateUrl !== "") {
                window.location.href = deactivateUrl;
            } else {
                window.location.reload();
            }
        }

        // "Skip & Deactivate": nothing is sent anywhere, not even to this site.
        $document.on(
            "click",
            '.pb-deactivation-popup button[data-action="skip"]',
            function () {
                if (submitting) {
                    return;
                }

                $deactivationPopUp.addClass("hidden");
                deactivate();
            },
        );

        // "Submit & Deactivate": the reason, the comment and the typed e-mail address, nothing else.
        $document.on(
            "click",
            '.pb-deactivation-popup button[data-action="submit"]',
            function () {
                var $this = $(this),
                    $body = $this.parents(".body"),
                    reason = $body
                        .find('input[name="feedback"]:checked')
                        .val();

                if (submitting || typeof reason !== "string" || reason === "") {
                    return;
                }

                submitting = true;

                $.ajax({
                    url: ajaxurl,
                    method: "POST",
                    data: {
                        action: "pb_handle_feedback_action",
                        nonce: $deactivationPopUp.data("nonce"),
                        data: {
                            feedback: reason,
                            suggestions: $body
                                .find('textarea[name="suggestions"]')
                                .val(),
                            email: $body.find('input[name="email"]').val(),
                        },
                    },
                    beforeSend: function () {
                        $body
                            .find("button[data-action]")
                            .prop("disabled", true);
                    },
                    // Sent or not, the plugin is deactivated: feedback never stands in the way.
                    complete: function () {
                        $deactivationPopUp.addClass("hidden");
                        deactivate();
                    },
                });
            },
        );
    });
})(jQuery);
