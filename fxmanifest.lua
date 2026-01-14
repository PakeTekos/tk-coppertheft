fx_version 'cerulean'
game 'gta5'
lua54 'yes'
author 'Grainbox'

shared_scripts {
	'@qb-core/shared/locale.lua',
	'locales/*.lua',
	'config.lua'
}

client_scripts {
	'client/main.lua'
}

server_scripts {
	'server/main.lua'
}

dependencies {
	'qb-core',
}

ui_page 'ui/index.html'

files {
	'ui/index.html',
	'ui/assets/*.js',
	'ui/assets/*.css',
	'ui/assets/*.png',
	'ui/assets/*.mp3',
	'ui/assets/builds/latest.json',
	'ui/assets/builds/meta/*.json'
}
