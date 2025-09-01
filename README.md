# [Backstage](https://backstage.io)

# Yarn installation

```sh
sudo npm install --global yarn
```

# Create Backstage app

```sh
npx @backstage/create-app@latest
```

## To start the app, run:

```sh
yarn install
yarn start
```

# Creating plugin

```sh
yarn new
yarn start
or
yarn workspace @backstage/plugin-<plugin-name> start
```

## AAdding a plugin page to the Sidebar

#### packages/app/src/components/Root/Root.tsx

```sh
<SidebarGroup label="Plugins" icon={<MenuIcon />}>
    <SidebarItem icon={ExtensionIcon} to="my-test-plugin" text="My Test Plugin" />
</SidebarGroup>
```
