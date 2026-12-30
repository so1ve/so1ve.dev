{
  inputs,
  pkgs,
  ...
}:

{
  overlays = [ inputs.js-toolchain-overlay.overlays.default ];

  languages.javascript = {
    enable = true;
    package = pkgs.node-bin.latest;
    pnpm = {
      enable = true;
      package = pkgs.pnpm-bin.fromPackageJSON ./package.json;
    };
    lsp.enable = false;
  };

  packages = with pkgs; [
    prettier
    prettierd
    vscode-langservers-extracted
    vtsls
  ];
}
