local Translations = {

}

if GetConvar('qb_locale', 'en') == 'en' then
	Lang = Locale:new({
		phrases = Translations,
		warnOnMissing = true,
		fallbackLang = Lang,
	})
end
