local QBCore = exports['qb-core']:GetCoreObject()

local playerCooldowns = {} -- k = citizenId, v = lastTimeUpdated

local function canSteal(Player)
	local citizenId = Player.PlayerData.citizenid
	local currentTime = GetGameTimer()

	if playerCooldowns[citizenId] then
		local lastTime = playerCooldowns[citizenId]
		local timeSinceLastUpdate = currentTime - lastTime
		if timeSinceLastUpdate < Config.Cooldown then
			return false
		end
	end
	return true
end

QBCore.Functions.CreateCallback("tk-coppertheft:server:canSteal", function(source, cb)
	local Player = QBCore.Functions.GetPlayer(source)
	if not Player then
		cb(false)
		return
	end

	cb(canSteal(Player))
end)

local function alertPolice(coords)
	if math.random(1, 100) > Config.AlertChance then
		return
	end

	TriggerEvent('police:triggerDispatch', coords, 'theft')
end

RegisterNetEvent("tk-coppertheft:server:stealCopper", function(data)
	assert(source, "Source not found")
	local src = source
	local Player = QBCore.Functions.GetPlayer(src)

	if not Player.Functions.HasItem(Config.HarvestItem) then
		return
	end

	if not data.coords or not data.model then return end

	local coords = data.coords
	local model = data.model

	-- Verify distance
	local ped = GetPlayerPed(src)
	local distance = #(coords - GetEntityCoords(ped))

	if distance > 10.0 then
		return
	end

	-- Verify Model
	local validModel = false
	for _, prop in pairs(Config.CopperProps) do
		if GetHashKey(prop) == model then
			validModel = true
			break
		end
	end

	if not validModel then
		return
	end

	if not canSteal(Player) then
		return
	end

	playerCooldowns[Player.PlayerData.citizenid] = GetGameTimer()

	local amount = math.random(Config.CopperDropRate.min, Config.CopperDropRate.max)

	-- Give Item
	if Player.Functions.AddItem(Config.CopperDropRate.item, amount) then
		TriggerClientEvent("qb-inventory:client:ItemBox", src, QBCore.Shared.Items[Config.CopperDropRate.item], "add",
			amount)
		playerCooldowns[Player.PlayerData.citizenid] = GetGameTimer()
		alertPolice(coords)
	else
		TriggerClientEvent('QBCore:Notify', src, "Vous n'avez pas assez de place dans votre inventaire", "error")
	end
end)
